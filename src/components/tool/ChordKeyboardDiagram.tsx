"use client";

interface ChordKeyboardDiagramProps {
  midiNotes: number[];
  chordLabel: string;
}

const WHITE_MIDI_RANGE = [
  60, 62, 64, 65, 67, 69, 71, // C4 .. B4
  72, 74, 76, 77, 79,         // C5 .. G5 (enough for any triad up to B4+7=F#5)
];

const BLACK_KEYS: Array<{ midi: number; leftSlot: number }> = [
  { midi: 61, leftSlot: 0 },  // C#4
  { midi: 63, leftSlot: 1 },  // D#4
  { midi: 66, leftSlot: 3 },  // F#4
  { midi: 68, leftSlot: 4 },  // G#4
  { midi: 70, leftSlot: 5 },  // A#4
  { midi: 73, leftSlot: 7 },  // C#5
  { midi: 75, leftSlot: 8 },  // D#5
  { midi: 78, leftSlot: 10 }, // F#5
];

const NOTE_LABELS: Record<number, string> = {
  0: "C",
  1: "C#",
  2: "D",
  3: "D#",
  4: "E",
  5: "F",
  6: "F#",
  7: "G",
  8: "G#",
  9: "A",
  10: "A#",
  11: "B",
};

export function ChordKeyboardDiagram({
  midiNotes,
  chordLabel,
}: ChordKeyboardDiagramProps) {
  const activeSet = new Set(midiNotes);
  const rootMidi = midiNotes[0];

  const whiteW = 24;
  const whiteH = 74;
  const blackW = 15;
  const blackH = 46;
  const totalW = WHITE_MIDI_RANGE.length * whiteW;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${whiteH}`}
      className="h-[74px] w-full max-w-[290px] select-none rounded-md border border-[#2C2A27] bg-[#141312]"
      role="img"
      aria-label={`Piano chord diagram for ${chordLabel}`}
    >
      {/* White Keys */}
      {WHITE_MIDI_RANGE.map((midi, i) => {
        const isActive = activeSet.has(midi);
        const isRoot = midi === rootMidi;
        const x = i * whiteW;
        return (
          <g key={midi}>
            <rect
              x={x + 0.5}
              y={0.5}
              width={whiteW - 1}
              height={whiteH - 1}
              rx={2}
              fill={isActive ? (isRoot ? "#D94E1F" : "#EA764B") : "#F5F2EC"}
              stroke="#2C2A27"
              strokeWidth={1}
            />
            {isActive ? (
              <text
                x={x + whiteW / 2}
                y={whiteH - 8}
                textAnchor="middle"
                fontSize={9}
                fontWeight={700}
                fill="#FFFFFF"
                fontFamily="monospace"
              >
                {NOTE_LABELS[midi % 12]}
              </text>
            ) : null}
          </g>
        );
      })}

      {/* Black Keys */}
      {BLACK_KEYS.map(({ midi, leftSlot }) => {
        const isActive = activeSet.has(midi);
        const isRoot = midi === rootMidi;
        const x = (leftSlot + 1) * whiteW - blackW / 2;
        return (
          <g key={midi}>
            <rect
              x={x}
              y={0}
              width={blackW}
              height={blackH}
              rx={2}
              fill={isActive ? (isRoot ? "#D94E1F" : "#EA764B") : "#1C1A18"}
              stroke="#141312"
              strokeWidth={1}
            />
            {isActive ? (
              <circle
                cx={x + blackW / 2}
                cy={blackH - 8}
                r={3}
                fill="#FFFFFF"
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
