export interface DetectedNote {
  midi: number;
  name: string;
  time: number;
  duration: number;
  velocity: number;
}

export type ConversionPhase =
  | "idle"
  | "loading_model"
  | "processing_audio"
  | "converting_notes"
  | "generating_midi"
  | "completed"
  | "failed";

export type TranscriptionQuality = "clean" | "balanced" | "detailed";

export const QUALITY_PRESETS: Record<
  TranscriptionQuality,
  {
    label: string;
    hint: string;
    onsetThreshold: number;
    frameThreshold: number;
    minNoteLen: number;
  }
> = {
  clean: {
    label: "Clean",
    hint: "Fewer ghost notes (best for noisy or dense tracks)",
    onsetThreshold: 0.62,
    frameThreshold: 0.42,
    minNoteLen: 8,
  },
  balanced: {
    label: "Balanced",
    hint: "Recommended for most piano, guitar & vocal clips",
    onsetThreshold: 0.5,
    frameThreshold: 0.3,
    minNoteLen: 5,
  },
  detailed: {
    label: "Detailed",
    hint: "Captures softer & faster notes (best for clean solo)",
    onsetThreshold: 0.35,
    frameThreshold: 0.2,
    minNoteLen: 3,
  },
};

export interface ConversionResult {
  notes: DetectedNote[];
  durationSec: number;
  midiBytes: Uint8Array;
  fileName: string;
  bpm?: number;
  quality?: TranscriptionQuality;
  createdAt?: string;
}

const NOTE_NAMES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

export function midiNumberToNoteName(midi: number): string {
  const clamped = Math.max(0, Math.min(127, Math.round(midi)));
  const octave = Math.floor(clamped / 12) - 1;
  return `${NOTE_NAMES[clamped % 12]}${octave}`;
}

export function sanitizeMidiFileName(originalName: string): string {
  const base = originalName
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9._-\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return `${base || "converted-audio"}.mid`;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export async function decodeAudioFile(file: File): Promise<AudioBuffer> {
  const arrayBuffer = await file.arrayBuffer();
  if (arrayBuffer.byteLength === 0) {
    throw new Error("EMPTY_FILE");
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    return await ctx.decodeAudioData(arrayBuffer);
  } finally {
    await ctx.close().catch(() => undefined);
  }
}

export function extractWaveformPeaks(
  buffer: AudioBuffer,
  barCount = 72
): number[] {
  const channelData = buffer.getChannelData(0);
  const blockSize = Math.max(1, Math.floor(channelData.length / barCount));
  const peaks: number[] = [];

  let maxPeak = 0.001;
  for (let i = 0; i < barCount; i++) {
    const start = i * blockSize;
    const end = Math.min(channelData.length, start + blockSize);
    let peak = 0;
    for (let j = start; j < end; j += Math.max(1, Math.floor(blockSize / 64))) {
      const abs = Math.abs(channelData[j]);
      if (abs > peak) peak = abs;
    }
    peaks.push(peak);
    if (peak > maxPeak) maxPeak = peak;
  }

  return peaks.map((p) => Math.max(0.12, Math.min(1, p / maxPeak)));
}

async function sliceAndResampleTo22050Mono(
  sourceBuffer: AudioBuffer,
  startSec: number,
  endSec: number
): Promise<AudioBuffer> {
  const targetSampleRate = 22050;
  const safeStart = Math.max(0, Math.min(startSec, sourceBuffer.duration));
  const safeEnd = Math.max(
    safeStart + 0.1,
    Math.min(endSec, sourceBuffer.duration)
  );
  const clipDuration = safeEnd - safeStart;
  const frameCount = Math.max(1, Math.ceil(clipDuration * targetSampleRate));

  const offlineCtx = new OfflineAudioContext(1, frameCount, targetSampleRate);
  const source = offlineCtx.createBufferSource();
  source.buffer = sourceBuffer;
  source.connect(offlineCtx.destination);
  source.start(0, safeStart, clipDuration);

  return await offlineCtx.startRendering();
}

export async function transcribeAudioSegment(
  sourceBuffer: AudioBuffer,
  startSec: number,
  endSec: number,
  originalFileName: string,
  onPhase: (phase: ConversionPhase) => void,
  onProgress: (percent: number | null) => void,
  quality: TranscriptionQuality = "balanced"
): Promise<ConversionResult> {
  onPhase("processing_audio");
  onProgress(null);

  const resampled = await sliceAndResampleTo22050Mono(
    sourceBuffer,
    startSec,
    endSec
  );

  onPhase("loading_model");
  const {
    BasicPitch,
    outputToNotesPoly,
    addPitchBendsToNoteEvents,
    noteFramesToTime,
  } = await import("@spotify/basic-pitch");

  const basicPitch = new BasicPitch("/model/model.json");

  const frames: number[][] = [];
  const onsets: number[][] = [];
  const contours: number[][] = [];

  onPhase("converting_notes");
  onProgress(0);

  await basicPitch.evaluateModel(
    resampled,
    (f: number[][], o: number[][], c: number[][]) => {
      frames.push(...f);
      onsets.push(...o);
      contours.push(...c);
    },
    (pct: number) => {
      onProgress(Math.max(0, Math.min(100, Math.round(pct * 100))));
    }
  );

  onPhase("generating_midi");
  onProgress(null);

  const preset = QUALITY_PRESETS[quality] ?? QUALITY_PRESETS.balanced;
  const rawNotes = outputToNotesPoly(
    frames,
    onsets,
    preset.onsetThreshold,
    preset.frameThreshold,
    preset.minNoteLen
  );
  const notesWithBends = addPitchBendsToNoteEvents(contours, rawNotes);
  const timedNotes = noteFramesToTime(notesWithBends);

  if (!timedNotes || timedNotes.length === 0) {
    throw new Error("NO_NOTES_DETECTED");
  }

  const { Midi } = await import("@tonejs/midi");
  const midi = new Midi();
  const track = midi.addTrack();
  track.name = "Transcribed Notes";

  const detectedNotes: DetectedNote[] = timedNotes
    .map((n) => {
      const time = Math.max(0, n.startTimeSeconds);
      const duration = Math.max(0.05, n.durationSeconds);
      const velocity = Math.max(0.15, Math.min(1, n.amplitude ?? 0.75));
      const pitch = Math.max(21, Math.min(108, Math.round(n.pitchMidi)));

      track.addNote({
        midi: pitch,
        time,
        duration,
        velocity,
      });

      return {
        midi: pitch,
        name: midiNumberToNoteName(pitch),
        time,
        duration,
        velocity,
      };
    })
    .sort((a, b) => a.time - b.time);

  const midiBytes = midi.toArray();
  const maxEnd = detectedNotes.reduce(
    (acc, n) => Math.max(acc, n.time + n.duration),
    resampled.duration
  );

  onPhase("completed");

  return {
    notes: detectedNotes,
    durationSec: maxEnd,
    midiBytes,
    fileName: sanitizeMidiFileName(originalFileName),
    quality,
    createdAt: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export async function parseMidiFile(file: File): Promise<ConversionResult> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.byteLength === 0) {
    throw new Error("EMPTY_FILE");
  }
  const { Midi } = await import("@tonejs/midi");
  const midi = new Midi(bytes);

  const notes: DetectedNote[] = [];
  for (const track of midi.tracks) {
    for (const n of track.notes) {
      notes.push({
        midi: n.midi,
        name: n.name || midiNumberToNoteName(n.midi),
        time: Math.max(0, n.time),
        duration: Math.max(0.05, n.duration),
        velocity: Math.max(0.15, Math.min(1, n.velocity)),
      });
    }
  }

  if (notes.length === 0) {
    throw new Error("NO_NOTES_DETECTED");
  }

  notes.sort((a, b) => a.time - b.time);
  const durationSec = notes.reduce(
    (acc, n) => Math.max(acc, n.time + n.duration),
    midi.duration || 1
  );

  const rawBpm = midi.header.tempos[0]?.bpm;
  const detectedBpm =
    typeof rawBpm === "number" && Number.isFinite(rawBpm)
      ? Math.max(40, Math.min(240, Math.round(rawBpm)))
      : 120;

  return {
    notes,
    durationSec,
    midiBytes: bytes,
    fileName: sanitizeMidiFileName(file.name),
    bpm: detectedBpm,
  };
}

/**
 * Original, copyright-free sample piano progression for instant preview.
 */
export async function createSamplePianoResult(): Promise<ConversionResult> {
  const pattern: Array<{ midi: number; time: number; duration: number; velocity: number }> = [
    // Bar 1: C major arpeggio + bass
    { midi: 48, time: 0.0, duration: 1.8, velocity: 0.65 },
    { midi: 60, time: 0.0, duration: 0.45, velocity: 0.78 },
    { midi: 64, time: 0.45, duration: 0.45, velocity: 0.8 },
    { midi: 67, time: 0.9, duration: 0.45, velocity: 0.85 },
    { midi: 72, time: 1.35, duration: 0.55, velocity: 0.88 },
    // Bar 2: A minor
    { midi: 45, time: 1.9, duration: 1.8, velocity: 0.65 },
    { midi: 60, time: 1.9, duration: 0.45, velocity: 0.75 },
    { midi: 64, time: 2.35, duration: 0.45, velocity: 0.8 },
    { midi: 69, time: 2.8, duration: 0.45, velocity: 0.85 },
    { midi: 72, time: 3.25, duration: 0.55, velocity: 0.86 },
    // Bar 3: F major
    { midi: 53, time: 3.8, duration: 1.8, velocity: 0.68 },
    { midi: 65, time: 3.8, duration: 0.45, velocity: 0.8 },
    { midi: 69, time: 4.25, duration: 0.45, velocity: 0.82 },
    { midi: 72, time: 4.7, duration: 0.45, velocity: 0.86 },
    { midi: 76, time: 5.15, duration: 0.55, velocity: 0.9 },
    // Bar 4: G -> C resolution
    { midi: 55, time: 5.7, duration: 1.0, velocity: 0.7 },
    { midi: 67, time: 5.7, duration: 0.45, velocity: 0.82 },
    { midi: 71, time: 6.15, duration: 0.45, velocity: 0.84 },
    { midi: 74, time: 6.6, duration: 0.5, velocity: 0.86 },
    { midi: 48, time: 7.1, duration: 1.2, velocity: 0.72 },
    { midi: 64, time: 7.1, duration: 1.2, velocity: 0.78 },
    { midi: 72, time: 7.1, duration: 1.2, velocity: 0.88 },
  ];

  const { Midi } = await import("@tonejs/midi");
  const midi = new Midi();
  const track = midi.addTrack();
  track.name = "Sample Piano";

  const notes: DetectedNote[] = pattern.map((n) => {
    track.addNote(n);
    return {
      ...n,
      name: midiNumberToNoteName(n.midi),
    };
  });

  return {
    notes,
    durationSec: 8.4,
    bpm: 120,
    midiBytes: midi.toArray(),
    fileName: "sample-piano-arpeggio.mid",
  };
}

/**
 * Builds a Synthesia-ready 2-track SMF Type 1 MIDI file:
 * - Track 1 (Channel 0): Right Hand (notes >= splitMidi, within 88-key A0-C8 range)
 * - Track 2 (Channel 1): Left Hand  (notes <  splitMidi, within 88-key A0-C8 range)
 */
export async function buildDualHandMidiBytes(
  notes: DetectedNote[],
  splitMidi = 60,
  bpm = 120
): Promise<Uint8Array> {
  const { Midi } = await import("@tonejs/midi");
  const midi = new Midi();
  midi.header.setTempo(Math.max(40, Math.min(240, Math.round(bpm || 120))));

  const rightTrack = midi.addTrack();
  rightTrack.name = "Piano Right Hand";
  rightTrack.channel = 0;
  rightTrack.instrument.number = 0;

  const leftTrack = midi.addTrack();
  leftTrack.name = "Piano Left Hand";
  leftTrack.channel = 1;
  leftTrack.instrument.number = 0;

  for (const n of notes) {
    if (n.midi < 21 || n.midi > 108) continue;
    const payload = {
      midi: n.midi,
      time: Math.max(0, n.time),
      duration: Math.max(0.05, n.duration),
      velocity: Math.max(0.15, Math.min(1, n.velocity)),
    };
    if (n.midi >= splitMidi) {
      rightTrack.addNote(payload);
    } else {
      leftTrack.addNote(payload);
    }
  }

  return midi.toArray();
}

export type VocalRangePreset = "all" | "male" | "female";

export const VOCAL_RANGE_BOUNDS: Record<
  VocalRangePreset,
  { minMidi: number; maxMidi: number; label: string }
> = {
  all: { minMidi: 40, maxMidi: 84, label: "E2–C6" },
  male: { minMidi: 40, maxMidi: 67, label: "E2–G4" },
  female: { minMidi: 53, maxMidi: 84, label: "F3–C6" },
};

export interface VocalCleanOptions {
  rangePreset: VocalRangePreset;
  monophonic: boolean;
  minDurationSec: number;
  transposeSemitones: number;
}

/**
 * Cleans vocal/hummed note transcriptions in-memory (0ms, no AI re-run):
 * - Filters to chosen vocal range
 * - Removes ultra-short breath/sibilant blips
 * - Enforces monophonic melody line (resolves overlapping harmonic ghost notes)
 * - Applies semitone transposition
 */
export function cleanVocalNotes(
  rawNotes: DetectedNote[],
  options: VocalCleanOptions
): DetectedNote[] {
  const { minMidi, maxMidi } = VOCAL_RANGE_BOUNDS[options.rangePreset];

  let filtered = rawNotes
    .filter(
      (n) =>
        n.midi >= minMidi &&
        n.midi <= maxMidi &&
        n.duration >= options.minDurationSec
    )
    .map((n) => ({ ...n }))
    .sort((a, b) => a.time - b.time || b.velocity - a.velocity);

  if (options.monophonic && filtered.length > 1) {
    const mono: DetectedNote[] = [];
    for (const note of filtered) {
      const prev = mono[mono.length - 1];
      if (!prev) {
        mono.push(note);
        continue;
      }
      const prevEnd = prev.time + prev.duration;
      // Simultaneous onset within 45ms -> keep stronger/higher-confidence note
      if (Math.abs(note.time - prev.time) < 0.045) {
        if (note.velocity > prev.velocity) {
          mono[mono.length - 1] = note;
        }
        continue;
      }
      // Overlapping tail -> trim previous note cleanly so melody stays monophonic
      if (note.time < prevEnd) {
        const trimmedDur = note.time - prev.time;
        if (trimmedDur >= Math.max(0.05, options.minDurationSec * 0.6)) {
          prev.duration = Number(trimmedDur.toFixed(3));
          mono.push(note);
        } else if (note.velocity > prev.velocity) {
          mono[mono.length - 1] = note;
        }
      } else {
        mono.push(note);
      }
    }
    filtered = mono;
  }

  return filtered.map((n) => {
    const shifted = Math.max(21, Math.min(108, Math.round(n.midi + options.transposeSemitones)));
    return {
      ...n,
      midi: shifted,
      name: midiNumberToNoteName(shifted),
    };
  });
}

export async function buildCleanMelodyMidiBytes(
  notes: DetectedNote[],
  bpm = 120,
  trackName = "Vocal Melody"
): Promise<Uint8Array> {
  const { Midi } = await import("@tonejs/midi");
  const midi = new Midi();
  midi.header.setTempo(Math.max(40, Math.min(240, Math.round(bpm || 120))));
  const track = midi.addTrack();
  track.name = trackName;
  track.channel = 0;
  track.instrument.number = 0;

  for (const n of notes) {
    track.addNote({
      midi: Math.max(21, Math.min(108, Math.round(n.midi))),
      time: Math.max(0, n.time),
      duration: Math.max(0.05, n.duration),
      velocity: Math.max(0.2, Math.min(1, n.velocity)),
    });
  }
  return midi.toArray();
}

/**
 * Sample monophonic vocal melody (with a couple of subtle breath/harmonic artifacts
 * so visitors can see Monophonic Lock and Breath Filter working live).
 */
export async function createSampleVocalMelodyResult(): Promise<ConversionResult> {
  const raw: Array<{ midi: number; time: number; duration: number; velocity: number }> = [
    { midi: 60, time: 0.1, duration: 0.55, velocity: 0.82 },
    { midi: 72, time: 0.11, duration: 0.12, velocity: 0.32 }, // overtone ghost
    { midi: 62, time: 0.7, duration: 0.45, velocity: 0.8 },
    { midi: 64, time: 1.2, duration: 0.75, velocity: 0.88 },
    { midi: 58, time: 2.0, duration: 0.06, velocity: 0.25 }, // breath blip
    { midi: 67, time: 2.1, duration: 0.6, velocity: 0.9 },
    { midi: 65, time: 2.75, duration: 0.45, velocity: 0.82 },
    { midi: 64, time: 3.25, duration: 0.85, velocity: 0.86 },
    { midi: 62, time: 4.2, duration: 0.5, velocity: 0.78 },
    { midi: 64, time: 4.75, duration: 0.5, velocity: 0.84 },
    { midi: 67, time: 5.3, duration: 0.65, velocity: 0.9 },
    { midi: 69, time: 6.0, duration: 0.55, velocity: 0.88 },
    { midi: 67, time: 6.6, duration: 1.2, velocity: 0.85 },
  ];

  const notes: DetectedNote[] = raw.map((n) => ({
    ...n,
    name: midiNumberToNoteName(n.midi),
  }));
  const midiBytes = await buildCleanMelodyMidiBytes(notes, 110, "Sample Vocal Melody");

  return {
    notes,
    durationSec: 8.0,
    bpm: 110,
    midiBytes,
    fileName: "sample-vocal-melody.mid",
  };
}
