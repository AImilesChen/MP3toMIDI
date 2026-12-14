import type { DetectedNote } from "./audio-to-midi";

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

function durationToType(beats: number): QuantizedScoreNote["noteType"] {
  if (beats >= 3.25) return "whole";
  if (beats >= 1.5) return "half";
  if (beats >= 0.75) return "quarter";
  return "eighth";
}

export function quantizeNotesForSheet(
  notes: DetectedNote[],
  bpm = 120
): {
  scoreNotes: QuantizedScoreNote[];
  measureCount: number;
  bpm: number;
} {
  const secPerBeat = 60 / Math.max(40, Math.min(240, bpm));
  const scoreNotes: QuantizedScoreNote[] = [];
  let maxMeasure = 0;

  for (const n of notes) {
    const pitch = Math.max(28, Math.min(96, Math.round(n.midi)));
    const info = STEP_MAP[pitch % 12];
    const octave = Math.floor(pitch / 12) - 1;
    const diatonicIndex = octave * 7 + info.diatonicOffset;
    const clef: "treble" | "bass" = pitch >= 60 ? "treble" : "bass";

    // Quantize start to nearest 1/2 beat (eighth note grid)
    const startBeat = Math.max(0, Math.round((n.time / secPerBeat) * 2) / 2);
    const rawBeats = Math.max(0.5, Math.round((n.duration / secPerBeat) * 2) / 2);
    const durationBeats = Math.min(4, rawBeats);
    const measureIndex = Math.floor(startBeat / 4);
    const beatInMeasure = startBeat - measureIndex * 4;
    if (measureIndex > maxMeasure) maxMeasure = measureIndex;

    scoreNotes.push({
      midi: pitch,
      name: n.name,
      step: info.step,
      alter: info.alter,
      octave,
      diatonicIndex,
      clef,
      startBeat,
      durationBeats,
      measureIndex,
      beatInMeasure,
      noteType: durationToType(durationBeats),
    });
  }

  scoreNotes.sort((a, b) => a.startBeat - b.startBeat || a.midi - b.midi);

  return {
    scoreNotes,
    measureCount: Math.max(1, maxMeasure + 1),
    bpm,
  };
}

/**
 * Exports a clean MusicXML 3.1 file compatible with MuseScore, Finale, and Sibelius.
 */
export function buildMusicXml(
  notes: DetectedNote[],
  title: string,
  bpm = 120
): string {
  const { scoreNotes, measureCount } = quantizeNotesForSheet(notes, bpm);
  const safeTitle = title
    .replace(/[<>&"']/g, "")
    .replace(/\.[^/.]+$/, "")
    .trim() || "Transcribed Score";

  const divisions = 2; // 2 divisions per quarter note (eighth-note resolution)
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
      lines.push("        <staves>2</staves>");
      lines.push("        <clef number=\"1\"><sign>G</sign><line>2</line></clef>");
      lines.push("        <clef number=\"2\"><sign>F</sign><line>4</line></clef>");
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
        const staff = n.clef === "treble" ? 1 : 2;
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
