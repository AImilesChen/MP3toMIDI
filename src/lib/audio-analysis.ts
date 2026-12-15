import { Midi } from "@tonejs/midi";

export type ConfidenceLevel = "high" | "medium" | "low";

export interface BpmResult {
  bpm: number;
  preciseBpm: number;
  tempoMarking: string;
  halfTimeBpm: number;
  doubleTimeBpm: number;
  confidence: ConfidenceLevel;
  durationSec: number;
}

export interface KeyCandidate {
  rootIndex: number;
  key: string;
  scale: "Major" | "Minor";
  label: string;
  relativeLabel: string;
  camelotCode: string;
  score: number;
}

export interface KeyResult {
  primary: KeyCandidate;
  candidates: KeyCandidate[];
  confidence: ConfidenceLevel;
  chroma: number[]; // 12 pitch classes C..B normalized 0..1
  durationSec: number;
}

export interface ChordSegment {
  chord: string;
  startSec: number;
  endSec: number;
  confidence: number;
}

export interface ChordResult {
  segments: ChordSegment[];
  uniqueChords: string[];
  confidence: ConfidenceLevel;
  durationSec: number;
}

export const PITCH_CLASS_NAMES = [
  "C",
  "C#",
  "D",
  "Eb",
  "E",
  "F",
  "F#",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
] as const;

// Standard Camelot Wheel codes indexed by pitch class C(0)..B(11)
const CAMELOT_MAJOR = [
  "8B", // C
  "3B", // C# / Db
  "10B", // D
  "5B", // Eb
  "12B", // E
  "7B", // F
  "2B", // F# / Gb
  "9B", // G
  "4B", // Ab
  "11B", // A
  "6B", // Bb
  "1B", // B
] as const;

const CAMELOT_MINOR = [
  "5A", // Cm
  "12A", // C#m
  "7A", // Dm
  "2A", // Ebm
  "9A", // Em
  "4A", // Fm
  "11A", // F#m
  "6A", // Gm
  "1A", // Abm
  "8A", // Am
  "3A", // Bbm
  "10A", // Bm
] as const;

export function getTempoMarking(bpm: number): string {
  if (bpm < 60) return "Largo";
  if (bpm < 76) return "Adagio";
  if (bpm < 108) return "Andante";
  if (bpm < 120) return "Moderato";
  if (bpm < 156) return "Allegro";
  if (bpm < 176) return "Vivace";
  return "Presto";
}

export function transposeKeyLabel(
  rootIndex: number,
  scale: "Major" | "Minor",
  semitones: number
): { rootIndex: number; label: string; camelotCode: string } {
  const shifted = ((rootIndex + semitones) % 12 + 12) % 12;
  return {
    rootIndex: shifted,
    label: `${PITCH_CLASS_NAMES[shifted]} ${scale}`,
    camelotCode: scale === "Major" ? CAMELOT_MAJOR[shifted] : CAMELOT_MINOR[shifted],
  };
}

const MAJOR_INTERVALS = [0, 2, 4, 5, 7, 9, 11];
const MINOR_INTERVALS = [0, 2, 3, 5, 7, 8, 10];

export function getScaleNotes(
  rootIndex: number,
  scale: "Major" | "Minor"
): { noteIndices: number[]; noteNames: string[] } {
  const intervals = scale === "Major" ? MAJOR_INTERVALS : MINOR_INTERVALS;
  const noteIndices = intervals.map((iv) => (rootIndex + iv) % 12);
  return {
    noteIndices,
    noteNames: noteIndices.map((idx) => PITCH_CLASS_NAMES[idx]),
  };
}

export function getCompatibleCamelotKeys(
  rootIndex: number,
  scale: "Major" | "Minor"
): Array<{ relation: string; label: string; camelotCode: string }> {
  // Fifth up (+7 semitones = Camelot +1), Fourth up (+5 semitones = Camelot -1), Relative (-3/+3)
  const fifthUp = (rootIndex + 7) % 12;
  const fifthDown = (rootIndex + 5) % 12;
  const relativeRoot = scale === "Major" ? (rootIndex + 9) % 12 : (rootIndex + 3) % 12;
  const relativeScale: "Major" | "Minor" = scale === "Major" ? "Minor" : "Major";

  const codeOf = (r: number, s: "Major" | "Minor") =>
    s === "Major" ? CAMELOT_MAJOR[r] : CAMELOT_MINOR[r];

  return [
    {
      relation: "Relative Key",
      label: `${PITCH_CLASS_NAMES[relativeRoot]} ${relativeScale}`,
      camelotCode: codeOf(relativeRoot, relativeScale),
    },
    {
      relation: "Energy Up (+1)",
      label: `${PITCH_CLASS_NAMES[fifthUp]} ${scale}`,
      camelotCode: codeOf(fifthUp, scale),
    },
    {
      relation: "Energy Down (-1)",
      label: `${PITCH_CLASS_NAMES[fifthDown]} ${scale}`,
      camelotCode: codeOf(fifthDown, scale),
    },
  ];
}

// Krumhansl-Schmuckler key profiles
const MAJOR_PROFILE = [
  6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88,
];
const MINOR_PROFILE = [
  6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17,
];

function getMonoSamples(buffer: AudioBuffer, maxSec = 180): {
  samples: Float32Array;
  sampleRate: number;
} {
  const sampleRate = buffer.sampleRate;
  const maxSamples = Math.min(buffer.length, Math.floor(sampleRate * maxSec));
  const mono = new Float32Array(maxSamples);
  const numChannels = buffer.numberOfChannels;

  for (let ch = 0; ch < numChannels; ch++) {
    const data = buffer.getChannelData(ch);
    const scale = 1 / numChannels;
    for (let i = 0; i < maxSamples; i++) {
      mono[i] += data[i] * scale;
    }
  }
  return { samples: mono, sampleRate };
}

/**
 * Local BPM estimation via onset-energy envelope + lag autocorrelation (60–180 BPM).
 */
export function detectBpm(buffer: AudioBuffer): BpmResult {
  const { samples, sampleRate } = getMonoSamples(buffer, 120);
  const frameSize = 1024;
  const hopSize = 512;
  const frameCount = Math.floor((samples.length - frameSize) / hopSize);

  if (frameCount < 32) {
    return {
      bpm: 120,
      preciseBpm: 120.0,
      tempoMarking: getTempoMarking(120),
      halfTimeBpm: 60,
      doubleTimeBpm: 240,
      confidence: "low",
      durationSec: buffer.duration,
    };
  }

  // 1. Short-time RMS energy
  const energies = new Float32Array(frameCount);
  for (let f = 0; f < frameCount; f++) {
    const offset = f * hopSize;
    let sum = 0;
    for (let i = 0; i < frameSize; i++) {
      const s = samples[offset + i];
      sum += s * s;
    }
    energies[f] = Math.sqrt(sum / frameSize);
  }

  // 2. Half-wave rectified onset flux
  const onset = new Float32Array(frameCount);
  let meanOnset = 0;
  for (let f = 1; f < frameCount; f++) {
    const diff = energies[f] - energies[f - 1];
    onset[f] = diff > 0 ? diff : 0;
    meanOnset += onset[f];
  }
  meanOnset /= frameCount;

  for (let f = 0; f < frameCount; f++) {
    onset[f] = Math.max(0, onset[f] - meanOnset * 0.5);
  }

  // 3. Autocorrelation across 60..180 BPM
  const framesPerSec = sampleRate / hopSize;
  const minLag = Math.max(1, Math.floor((60 / 180) * framesPerSec));
  const maxLag = Math.min(
    Math.floor(frameCount / 2),
    Math.ceil((60 / 60) * framesPerSec)
  );

  let bestLag = minLag;
  let bestScore = -1;
  let totalScore = 0;
  let lagCount = 0;

  for (let lag = minLag; lag <= maxLag; lag++) {
    let corr = 0;
    const limit = frameCount - lag;
    for (let i = 0; i < limit; i++) {
      corr += onset[i] * onset[i + lag];
    }
    corr /= limit;

    // Gentle perceptual prior favoring 80–155 BPM to reduce octave errors
    const candidateBpm = (60 * framesPerSec) / lag;
    const prior =
      candidateBpm >= 80 && candidateBpm <= 155
        ? 1.12
        : candidateBpm >= 68 && candidateBpm <= 170
        ? 1.0
        : 0.88;
    const weighted = corr * prior;

    totalScore += weighted;
    lagCount++;

    if (weighted > bestScore) {
      bestScore = weighted;
      bestLag = lag;
    }
  }

  const rawBpm = (60 * framesPerSec) / bestLag;
  const preciseBpm = Number(rawBpm.toFixed(1));
  const bpm = Math.round(rawBpm);
  const avgScore = lagCount > 0 ? totalScore / lagCount : 0;
  const peakRatio = avgScore > 0 ? bestScore / avgScore : 0;

  const confidence: ConfidenceLevel =
    peakRatio >= 2.2 ? "high" : peakRatio >= 1.45 ? "medium" : "low";

  return {
    bpm,
    preciseBpm,
    tempoMarking: getTempoMarking(bpm),
    halfTimeBpm: Math.round(bpm / 2),
    doubleTimeBpm: Math.round(bpm * 2),
    confidence,
    durationSec: buffer.duration,
  };
}

/**
 * Compute 12-bin chromagram via Goertzel energy across MIDI notes C2 (36) to B5 (83).
 */
function computeChromaForSlice(
  samples: Float32Array,
  sampleRate: number,
  startIdx: number,
  endIdx: number
): { chroma: number[]; energy: number } {
  const chroma = new Array<number>(12).fill(0);
  const sliceLen = endIdx - startIdx;
  if (sliceLen < 256) return { chroma, energy: 0 };

  // Downsample stride for fast browser execution (~11025 Hz effective)
  const stride = Math.max(1, Math.floor(sampleRate / 11025));
  const effRate = sampleRate / stride;
  const N = Math.min(4096, Math.floor(sliceLen / stride));
  if (N < 128) return { chroma, energy: 0 };

  // Extract windowed frame from center of slice
  const frame = new Float32Array(N);
  const centerStart = startIdx + Math.floor((sliceLen - N * stride) / 2);
  let energySum = 0;

  for (let i = 0; i < N; i++) {
    const win = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));
    const val = (samples[centerStart + i * stride] || 0) * win;
    frame[i] = val;
    energySum += val * val;
  }

  const rms = Math.sqrt(energySum / N);
  if (rms < 0.002) {
    return { chroma, energy: rms };
  }

  // Goertzel across MIDI 36 (C2 = 65.4Hz) .. 83 (B5 = 987.8Hz)
  for (let midi = 36; midi <= 83; midi++) {
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    if (freq >= effRate * 0.45) continue;

    const omega = (2 * Math.PI * freq) / effRate;
    const coeff = 2 * Math.cos(omega);
    let s0 = 0;
    let s1 = 0;
    let s2 = 0;

    for (let i = 0; i < N; i++) {
      s0 = frame[i] + coeff * s1 - s2;
      s2 = s1;
      s1 = s0;
    }

    const power = s1 * s1 + s2 * s2 - coeff * s1 * s2;
    if (power > 0) {
      chroma[midi % 12] += Math.sqrt(power);
    }
  }

  const maxBin = Math.max(...chroma, 0.0001);
  return {
    chroma: chroma.map((v) => v / maxBin),
    energy: rms,
  };
}

function pearsonCorrelation(a: number[], b: number[]): number {
  const n = a.length;
  let meanA = 0;
  let meanB = 0;
  for (let i = 0; i < n; i++) {
    meanA += a[i];
    meanB += b[i];
  }
  meanA /= n;
  meanB /= n;

  let num = 0;
  let denA = 0;
  let denB = 0;
  for (let i = 0; i < n; i++) {
    const da = a[i] - meanA;
    const db = b[i] - meanB;
    num += da * db;
    denA += da * da;
    denB += db * db;
  }
  const den = Math.sqrt(denA * denB);
  return den > 0 ? num / den : 0;
}

/**
 * Local musical key estimation via multi-window chromagram + Krumhansl-Schmuckler profiles.
 */
export function detectKey(buffer: AudioBuffer): KeyResult {
  const { samples, sampleRate } = getMonoSamples(buffer, 120);
  const totalChroma = new Array<number>(12).fill(0);
  const windowSec = 1.5;
  const windowSamples = Math.floor(windowSec * sampleRate);
  const numWindows = Math.max(1, Math.min(48, Math.floor(samples.length / windowSamples)));

  for (let w = 0; w < numWindows; w++) {
    const start = Math.floor((w / numWindows) * Math.max(0, samples.length - windowSamples));
    const end = Math.min(samples.length, start + windowSamples);
    const { chroma, energy } = computeChromaForSlice(samples, sampleRate, start, end);
    if (energy > 0.002) {
      for (let i = 0; i < 12; i++) {
        totalChroma[i] += chroma[i] * energy;
      }
    }
  }

  const maxChroma = Math.max(...totalChroma, 0.0001);
  const normChroma = totalChroma.map((v) => v / maxChroma);

  const candidates: KeyCandidate[] = [];
  for (let root = 0; root < 12; root++) {
    const rotated = normChroma.map((_, i) => normChroma[(i + root) % 12]);
    const majScore = pearsonCorrelation(rotated, MAJOR_PROFILE);
    const minScore = pearsonCorrelation(rotated, MINOR_PROFILE);

    const relMinorIdx = (root + 9) % 12;
    const relMajorIdx = (root + 3) % 12;

    candidates.push({
      rootIndex: root,
      key: PITCH_CLASS_NAMES[root],
      scale: "Major",
      label: `${PITCH_CLASS_NAMES[root]} Major`,
      relativeLabel: `${PITCH_CLASS_NAMES[relMinorIdx]} Minor`,
      camelotCode: CAMELOT_MAJOR[root],
      score: majScore,
    });
    candidates.push({
      rootIndex: root,
      key: PITCH_CLASS_NAMES[root],
      scale: "Minor",
      label: `${PITCH_CLASS_NAMES[root]} Minor`,
      relativeLabel: `${PITCH_CLASS_NAMES[relMajorIdx]} Major`,
      camelotCode: CAMELOT_MINOR[root],
      score: minScore,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  const top3 = candidates.slice(0, 3);
  const primary = top3[0];
  const margin = primary.score - (top3[1]?.score ?? 0);

  const confidence: ConfidenceLevel =
    primary.score >= 0.72 && margin >= 0.06
      ? "high"
      : primary.score >= 0.45
      ? "medium"
      : "low";

  return {
    primary,
    candidates: top3,
    confidence,
    chroma: normChroma,
    durationSec: buffer.duration,
  };
}

/**
 * Local chord progression detection via windowed chromagram + major/minor triad cosine matching.
 */
export function detectChords(buffer: AudioBuffer): ChordResult {
  const { samples, sampleRate } = getMonoSamples(buffer, 180);
  const windowSec = 1.25;
  const windowSamples = Math.floor(windowSec * sampleRate);
  const totalWindows = Math.max(1, Math.floor(samples.length / windowSamples));

  // Precompute 24 triad templates (12 major + 12 minor)
  const templates: Array<{ name: string; vec: number[] }> = [];
  for (let r = 0; r < 12; r++) {
    const maj = new Array<number>(12).fill(0);
    maj[r] = 1.0;
    maj[(r + 4) % 12] = 0.85;
    maj[(r + 7) % 12] = 0.9;
    templates.push({ name: PITCH_CLASS_NAMES[r], vec: maj });

    const min = new Array<number>(12).fill(0);
    min[r] = 1.0;
    min[(r + 3) % 12] = 0.85;
    min[(r + 7) % 12] = 0.9;
    templates.push({ name: `${PITCH_CLASS_NAMES[r]}m`, vec: min });
  }

  const rawSegments: ChordSegment[] = [];
  let scoreSum = 0;

  for (let w = 0; w < totalWindows; w++) {
    const startIdx = w * windowSamples;
    const endIdx = Math.min(samples.length, startIdx + windowSamples);
    const startSec = startIdx / sampleRate;
    const endSec = endIdx / sampleRate;

    const { chroma, energy } = computeChromaForSlice(samples, sampleRate, startIdx, endIdx);
    if (energy < 0.004) continue;

    let bestChord = "N.C.";
    let bestSim = 0;
    const chromaNorm = Math.sqrt(chroma.reduce((acc, v) => acc + v * v, 0)) || 1;

    for (const tpl of templates) {
      let dot = 0;
      let tplNorm = 0;
      for (let i = 0; i < 12; i++) {
        dot += chroma[i] * tpl.vec[i];
        tplNorm += tpl.vec[i] * tpl.vec[i];
      }
      const sim = dot / (chromaNorm * Math.sqrt(tplNorm));
      if (sim > bestSim) {
        bestSim = sim;
        bestChord = tpl.name;
      }
    }

    if (bestSim >= 0.42) {
      scoreSum += bestSim;
      rawSegments.push({
        chord: bestChord,
        startSec: Number(startSec.toFixed(2)),
        endSec: Number(endSec.toFixed(2)),
        confidence: Number(bestSim.toFixed(2)),
      });
    }
  }

  // Merge adjacent identical chords
  const merged: ChordSegment[] = [];
  for (const seg of rawSegments) {
    const prev = merged[merged.length - 1];
    if (prev && prev.chord === seg.chord && seg.startSec - prev.endSec <= 0.3) {
      prev.endSec = seg.endSec;
      prev.confidence = Number(((prev.confidence + seg.confidence) / 2).toFixed(2));
    } else {
      merged.push({ ...seg });
    }
  }

  const avgSim = rawSegments.length > 0 ? scoreSum / rawSegments.length : 0;
  const confidence: ConfidenceLevel =
    avgSim >= 0.72 ? "high" : avgSim >= 0.55 ? "medium" : "low";

  const uniqueChords = Array.from(new Set(merged.map((s) => s.chord)));

  return {
    segments: merged,
    uniqueChords,
    confidence,
    durationSec: buffer.duration,
  };
}

/**
 * Generates an original 9.6s 100-BPM C-Major (C -> Am -> F -> G) piano sample AudioBuffer + WAV Blob URL.
 */
export function createSampleAnalysisAudio(): {
  buffer: AudioBuffer;
  wavUrl: string;
  fileName: string;
} {
  const sampleRate = 22050;
  const bpm = 100;
  const beatSec = 60 / bpm; // 0.6s per beat -> 16 beats = 9.6s
  const durationSec = beatSec * 16;
  const length = Math.floor(sampleRate * durationSec);

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const ctx = new AudioCtx();
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // 4 chords x 4 beats each: C -> Am -> F -> G
  const progression = [
    { startBeat: 0, notes: [48, 60, 64, 67] }, // C
    { startBeat: 4, notes: [45, 60, 64, 69] }, // Am
    { startBeat: 8, notes: [53, 60, 65, 69] }, // F
    { startBeat: 12, notes: [55, 59, 62, 67] }, // G
  ];

  for (const bar of progression) {
    for (let beatOffset = 0; beatOffset < 4; beatOffset++) {
      const tStart = (bar.startBeat + beatOffset) * beatSec;
      const startIdx = Math.floor(tStart * sampleRate);
      const hitLen = Math.floor(beatSec * 0.92 * sampleRate);
      const accent = beatOffset === 0 ? 1.0 : 0.68;

      for (const midi of bar.notes) {
        const freq = 440 * Math.pow(2, (midi - 69) / 12);
        for (let i = 0; i < hitLen && startIdx + i < length; i++) {
          const dt = i / sampleRate;
          const env = Math.min(1, dt / 0.01) * Math.exp(-dt * 4.2) * accent;
          const wave =
            Math.sin(2 * Math.PI * freq * dt) +
            0.25 * Math.sin(2 * Math.PI * 2 * freq * dt);
          data[startIdx + i] += wave * env * 0.16;
        }
      }
    }
  }

  void ctx.close().catch(() => undefined);

  // Encode lightweight 16-bit WAV for native <audio> playback
  const wavBytes = new ArrayBuffer(44 + length * 2);
  const view = new DataView(wavBytes);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, length * 2, true);
  for (let i = 0; i < length; i++) {
    const clamped = Math.max(-1, Math.min(1, data[i]));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }

  const wavUrl = URL.createObjectURL(new Blob([wavBytes], { type: "audio/wav" }));
  return {
    buffer,
    wavUrl,
    fileName: "sample-c-major-100bpm.wav",
  };
}

export interface ChordTriadInfo {
  label: string;
  rootIndex: number;
  quality: "major" | "minor";
  pitchClasses: number[];
  noteNames: string[];
  midiNotes: number[];
}

export function getChordTriadInfo(chord: string, semitones = 0): ChordTriadInfo {
  const trimmed = chord.trim();
  const isMinor = trimmed.endsWith("m");
  const rootName = isMinor ? trimmed.slice(0, -1) : trimmed;
  const baseIdx = (PITCH_CLASS_NAMES as readonly string[]).indexOf(rootName);
  const safeBase = baseIdx >= 0 ? baseIdx : 0;
  const shiftedRoot = ((safeBase + semitones) % 12 + 12) % 12;
  const intervals = isMinor ? [0, 3, 7] : [0, 4, 7];

  const pitchClasses = intervals.map((iv) => (shiftedRoot + iv) % 12);
  const noteNames = pitchClasses.map((pc) => PITCH_CLASS_NAMES[pc]);
  // Voiced cleanly in middle register (C4=60 .. B4=71 + intervals)
  const rootMidi = 60 + shiftedRoot;
  const midiNotes = intervals.map((iv) => rootMidi + iv);

  return {
    label: `${PITCH_CLASS_NAMES[shiftedRoot]}${isMinor ? "m" : ""}`,
    rootIndex: shiftedRoot,
    quality: isMinor ? "minor" : "major",
    pitchClasses,
    noteNames,
    midiNotes,
  };
}

export function transposeChordLabel(chord: string, semitones: number): string {
  return getChordTriadInfo(chord, semitones).label;
}

export function buildChordProgressionMidi(
  segments: ChordSegment[],
  semitones = 0,
  bpm = 120
): Uint8Array {
  const midi = new Midi();
  midi.header.setTempo(Math.max(40, Math.min(240, Math.round(bpm || 120))));
  const track = midi.addTrack();
  track.name = "Detected Chords";
  track.instrument.number = 0; // Acoustic Grand Piano

  for (const seg of segments) {
    const triad = getChordTriadInfo(seg.chord, semitones);
    const duration = Math.max(0.25, seg.endSec - seg.startSec);
    for (const midiNote of triad.midiNotes) {
      track.addNote({
        midi: midiNote,
        time: Math.max(0, seg.startSec),
        duration,
        velocity: 0.78,
      });
    }
  }

  return midi.toArray();
}
