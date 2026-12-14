"use client";

import { useMemo, useState } from "react";
import type { DetectedNote } from "@/lib/audio-to-midi";
import { midiNumberToNoteName } from "@/lib/audio-to-midi";

interface PianoRollProps {
  notes: DetectedNote[];
  durationSec: number;
  currentTimeSec: number;
}

const BLACK_KEY_INDICES = new Set([1, 3, 6, 8, 10]);

export function PianoRoll({
  notes,
  durationSec,
  currentTimeSec,
}: PianoRollProps) {
  const [zoom, setZoom] = useState(1);
  const [hoveredNote, setHoveredNote] = useState<DetectedNote | null>(null);

  const { minMidi, maxMidi, rowCount } = useMemo(() => {
    if (notes.length === 0) {
      return { minMidi: 48, maxMidi: 72, rowCount: 25 };
    }
    let min = 127;
    let max = 0;
    for (const n of notes) {
      if (n.midi < min) min = n.midi;
      if (n.midi > max) max = n.midi;
    }
    const paddedMin = Math.max(21, min - 2);
    const paddedMax = Math.min(108, Math.max(paddedMin + 14, max + 2));
    return {
      minMidi: paddedMin,
      maxMidi: paddedMax,
      rowCount: paddedMax - paddedMin + 1,
    };
  }, [notes]);

  const rowHeight = 14;
  const totalHeight = rowCount * rowHeight;
  const pixelsPerSec = 90 * zoom;
  const canvasWidth = Math.max(520, Math.ceil(durationSec * pixelsPerSec) + 24);
  const playheadX = Math.max(0, Math.min(canvasWidth, currentTimeSec * pixelsPerSec));

  const pitches = useMemo(() => {
    const arr: number[] = [];
    for (let m = maxMidi; m >= minMidi; m--) {
      arr.push(m);
    }
    return arr;
  }, [minMidi, maxMidi]);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-studio-muted">
        <span>
          {hoveredNote
            ? `NOTE: ${hoveredNote.name} · ${hoveredNote.time.toFixed(2)}s (${hoveredNote.duration.toFixed(2)}s)`
            : `PIANO ROLL · ${notes.length} notes · ${midiNumberToNoteName(minMidi)}–${midiNumberToNoteName(maxMidi)}`}
        </span>
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
            aria-label="Zoom out Piano Roll"
            className="min-h-8 min-w-8 rounded border border-studio-border bg-studio-panel px-2 text-studio-text hover:border-accent"
          >
            −
          </button>
          <span className="min-w-[44px] text-center">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
            aria-label="Zoom in Piano Roll"
            className="min-h-8 min-w-8 rounded border border-studio-border bg-studio-panel px-2 text-studio-text hover:border-accent"
          >
            +
          </button>
        </div>
      </div>

      <div className="grid max-h-[320px] grid-cols-[44px_1fr] overflow-y-auto rounded-lg border border-studio-border bg-[#191816]">
        {/* Piano keys sidebar */}
        <div
          className="border-r border-studio-border bg-[#24221F]"
          style={{ height: `${totalHeight}px` }}
          aria-hidden="true"
        >
          {pitches.map((midi) => {
            const isBlack = BLACK_KEY_INDICES.has(midi % 12);
            const isC = midi % 12 === 0;
            return (
              <div
                key={midi}
                style={{ height: `${rowHeight}px` }}
                className={`flex items-center justify-end border-b border-[#1A1816] pr-1 font-mono text-[9px] leading-none ${
                  isBlack
                    ? "w-7 bg-[#141312] text-studio-muted"
                    : "w-full bg-[#FBF9F5] text-[#57534E]"
                }`}
              >
                {isC ? midiNumberToNoteName(midi) : ""}
              </div>
            );
          })}
        </div>

        {/* Horizontally scrollable note grid */}
        <div className="overflow-x-auto">
          <svg
            width={canvasWidth}
            height={totalHeight}
            className="block"
            role="img"
            aria-label={`Piano roll showing ${notes.length} detected MIDI notes`}
          >
            {/* Horizontal pitch rows */}
            {pitches.map((midi, idx) => {
              const isBlack = BLACK_KEY_INDICES.has(midi % 12);
              return (
                <rect
                  key={`row-${midi}`}
                  x={0}
                  y={idx * rowHeight}
                  width={canvasWidth}
                  height={rowHeight}
                  fill={isBlack ? "#161513" : "#1C1B19"}
                  stroke="#252320"
                  strokeWidth="0.5"
                />
              );
            })}

            {/* Vertical 1-second grid lines */}
            {Array.from({ length: Math.ceil(durationSec) + 1 }).map((_, sec) => (
              <line
                key={`sec-${sec}`}
                x1={sec * pixelsPerSec}
                y1={0}
                x2={sec * pixelsPerSec}
                y2={totalHeight}
                stroke={sec % 4 === 0 ? "#35322E" : "#262421"}
                strokeWidth="1"
              />
            ))}

            {/* Note blocks */}
            {notes.map((note, idx) => {
              const rowIdx = maxMidi - note.midi;
              const x = note.time * pixelsPerSec;
              const y = rowIdx * rowHeight + 1;
              const w = Math.max(6, note.duration * pixelsPerSec);
              const isActive =
                currentTimeSec >= note.time &&
                currentTimeSec <= note.time + note.duration;

              return (
                <rect
                  key={`n-${idx}-${note.midi}-${note.time}`}
                  x={x}
                  y={y}
                  width={w}
                  height={rowHeight - 2}
                  rx={3}
                  fill={isActive ? "#F59E0B" : "#D94E1F"}
                  opacity={Math.max(0.55, note.velocity)}
                  onMouseEnter={() => setHoveredNote(note)}
                  onMouseLeave={() => setHoveredNote(null)}
                  onClick={() => setHoveredNote(note)}
                  className="cursor-pointer transition-opacity hover:opacity-100"
                />
              );
            })}

            {/* Playhead */}
            <line
              x1={playheadX}
              y1={0}
              x2={playheadX}
              y2={totalHeight}
              stroke="#FBF9F5"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
