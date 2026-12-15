import { midiNumberToNoteName, type DetectedNote } from "./audio-to-midi";

export type SheetClefMode = "grand" | "treble" | "bass";
export type SheetNoteLabelMode = "off" | "letter" | "solfege";

export interface QuantizedScoreNote {
  midi: number;
  name: string;
  step: "C" | "D" | "E" | "F" | "G" | "A" | "B";
  alter: 0 | 1;
  octave: number;
  diatonicIndex: number; // C4 = 28
  clef: "treble" | "bass";
  startBeat: number;
  durationBeats: number;
  measureIndex: number;
  beatInMeasure: number;
  timeSec: number;
  endSec: number;
  noteType: "whole" | "half" | "quarter" | "eighth";
}

const STEP_MAP: Array<{ step: QuantizedScoreNote["step"]; alter: 0 | 1; diatonicOffset: number }> = [
  { step: "C", alter: 0, diatonicOffset: 0 },
  { step: "C", alter: 1, diatonicOffset: 0 },
  { step: "D", alter: 0, diatonicOffset: 1 },
  { step: "D", alter: 1, diatonicOffset: 1 },
  { step: "E", alter: 0, diatonicOffset: 2 },
  { step: "F", alter: 0, diatonicOffset: 3 },
  { step: "F", alter: 1, diatonicOffset: 3 },
  { step: "G", alter: 0, diatonicOffset: 4 },
  { step: "G", alter: 1, diatonicOffset: 4 },
  { step: "A", alter: 0, diatonicOffset: 5 },
  { step: "A", alter: 1, diatonicOffset: 5 },
  { step: "B", alter: 0, diatonicOffset: 6 },
];

const SOLFEGE_MAP: Record<QuantizedScoreNote["step"], string> = {
  C: "Do",
  D: "Re",
  E: "Mi",
  F: "Fa",
  G: "Sol",
  A: "La",
  B: "Si",
};

export function formatSheetNoteLabel(
  note: Pick<QuantizedScoreNote, "step" | "alter">,
  mode: SheetNoteLabelMode
): string {
  if (mode === "off") return "";
  const sharp = note.alter === 1 ? "♯" : "";
  if (mode === "solfege") return `${SOLFEGE_MAP[note.step]}${sharp}`;
  return `${note.step}${sharp}`;
}

function durationToType(beats: number): QuantizedScoreNote["noteType"] {
  if (beats >= 3.25) return "whole";
  if (beats >= 1.5) return "half";
  if (beats >= 0.75) return "quarter";
  return "eighth";
}

export function transposeAndFilterNotes(
  notes: DetectedNote[],
  transposeSemitones = 0,
  clefMode: SheetClefMode = "grand"
): DetectedNote[] {
  const result: DetectedNote[] = [];
  for (const n of notes) {
    const shifted = Math.max(21, Math.min(108, Math.round(n.midi + transposeSemitones)));
    if (clefMode === "treble" && shifted < 60) continue;
    if (clefMode === "bass" && shifted >= 60) continue;
    result.push({
      ...n,
      midi: shifted,
      name: midiNumberToNoteName(shifted),
    });
  }
  return result;
}

export function quantizeNotesForSheet(
  notes: DetectedNote[],
  bpm = 120,
  transposeSemitones = 0,
  clefMode: SheetClefMode = "grand"
): {
  scoreNotes: QuantizedScoreNote[];
  measureCount: number;
  bpm: number;
} {
  const safeBpm = Math.max(40, Math.min(240, bpm));
  const secPerBeat = 60 / safeBpm;
  const scoreNotes: QuantizedScoreNote[] = [];
  let maxMeasure = 0;

  for (const n of notes) {
    const pitch = Math.max(28, Math.min(96, Math.round(n.midi + transposeSemitones)));
    if (clefMode === "treble" && pitch < 60) continue;
    if (clefMode === "bass" && pitch >= 60) continue;

    const info = STEP_MAP[pitch % 12];
    const octave = Math.floor(pitch / 12) - 1;
    const diatonicIndex = octave * 7 + info.diatonicOffset;
    const clef: "treble" | "bass" =
      clefMode === "treble" ? "treble" : clefMode === "bass" ? "bass" : pitch >= 60 ? "treble" : "bass";

    // Quantize start to nearest 1/2 beat (eighth note grid)
    const startBeat = Math.max(0, Math.round((n.time / secPerBeat) * 2) / 2);
    const rawBeats = Math.max(0.5, Math.round((n.duration / secPerBeat) * 2) / 2);
    const durationBeats = Math.min(4, rawBeats);
    const measureIndex = Math.floor(startBeat / 4);
    const beatInMeasure = startBeat - measureIndex * 4;
    if (measureIndex > maxMeasure) maxMeasure = measureIndex;

    scoreNotes.push({
      midi: pitch,
      name: midiNumberToNoteName(pitch),
      step: info.step,
      alter: info.alter,
      octave,
      diatonicIndex,
      clef,
      startBeat,
      durationBeats,
      measureIndex,
      beatInMeasure,
      timeSec: n.time,
      endSec: n.time + Math.max(0.08, n.duration),
      noteType: durationToType(durationBeats),
    });
  }

  // Keep total measure count consistent with full song length even when filtering one hand
  for (const n of notes) {
    const startBeat = Math.max(0, Math.round((n.time / secPerBeat) * 2) / 2);
    const measureIndex = Math.floor(startBeat / 4);
    if (measureIndex > maxMeasure) maxMeasure = measureIndex;
  }

  scoreNotes.sort((a, b) => a.startBeat - b.startBeat || a.midi - b.midi);

  return {
    scoreNotes,
    measureCount: Math.max(1, maxMeasure + 1),
    bpm: safeBpm,
  };
}

/**
 * Exports a clean MusicXML 3.1 file compatible with MuseScore, Finale, and Sibelius.
 */
export function buildMusicXml(
  notes: DetectedNote[],
  title: string,
  bpm = 120,
  transposeSemitones = 0,
  clefMode: SheetClefMode = "grand"
): string {
  const { scoreNotes, measureCount } = quantizeNotesForSheet(
    notes,
    bpm,
    transposeSemitones,
    clefMode
  );
  const safeTitle =
    title
      .replace(/[<>&"']/g, "")
      .replace(/\.[^/.]+$/, "")
      .trim() || "Transcribed Score";

  const divisions = 2; // 2 divisions per quarter note (eighth-note resolution)
  const staves = clefMode === "grand" ? 2 : 1;
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">',
    '<score-partwise version="3.1">',
    `  <work><work-title>${safeTitle}</work-title></work>`,
    '  <part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>',
    '  <part id="P1">',
  ];

  for (let m = 0; m < measureCount; m++) {
    lines.push(`    <measure number="${m + 1}">`);
    if (m === 0) {
      lines.push("      <attributes>");
      lines.push(`        <divisions>${divisions}</divisions>`);
      lines.push("        <key><fifths>0</fifths></key>");
      lines.push("        <time><beats>4</beats><beat-type>4</beat-type></time>");
      lines.push(`        <staves>${staves}</staves>`);
      if (clefMode === "grand") {
        lines.push('        <clef number="1"><sign>G</sign><line>2</line></clef>');
        lines.push('        <clef number="2"><sign>F</sign><line>4</line></clef>');
      } else if (clefMode === "treble") {
        lines.push('        <clef number="1"><sign>G</sign><line>2</line></clef>');
      } else {
        lines.push('        <clef number="1"><sign>F</sign><line>4</line></clef>');
      }
      lines.push("      </attributes>");
      lines.push(
        `      <direction placement="above"><sound tempo="${Math.round(bpm)}"/></direction>`
      );
    }

    const inMeasure = scoreNotes.filter((n) => n.measureIndex === m);
    if (inMeasure.length === 0) {
      lines.push(
        `      <note><rest/><duration>${4 * divisions}</duration><type>whole</type><staff>1</staff></note>`
      );
    } else {
      let prevBeat = -1;
      for (const n of inMeasure) {
        const isChord = prevBeat === n.beatInMeasure;
        const durDivs = Math.max(1, Math.round(n.durationBeats * divisions));
        const staff = clefMode === "grand" ? (n.clef === "treble" ? 1 : 2) : 1;
        lines.push("      <note>");
        if (isChord) lines.push("        <chord/>");
        lines.push("        <pitch>");
        lines.push(`          <step>${n.step}</step>`);
        if (n.alter === 1) lines.push("          <alter>1</alter>");
        lines.push(`          <octave>${n.octave}</octave>`);
        lines.push("        </pitch>");
        lines.push(`        <duration>${durDivs}</duration>`);
        lines.push(`        <type>${n.noteType}</type>`);
        lines.push(`        <staff>${staff}</staff>`);
        lines.push("      </note>");
        prevBeat = n.beatInMeasure;
      }
    }
    lines.push("    </measure>");
  }

  lines.push("  </part>");
  lines.push("</score-partwise>");
  return lines.join("\n");
}
