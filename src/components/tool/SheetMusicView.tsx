"use client";

import { useMemo, useState } from "react";
import type { DetectedNote } from "@/lib/audio-to-midi";
import { quantizeNotesForSheet, type QuantizedScoreNote } from "@/lib/midi-to-sheet";

interface SheetMusicViewProps {
  notes: DetectedNote[];
  title: string;
  bpm?: number;
}

const MEASURES_PER_SYSTEM = 4;
const STEP_Y = 6; // Half-space between adjacent diatonic notes
// Treble staff lines: E4(30), G4(32), B4(34), D5(36), F5(38) -> top line F5 at y=0
const TREBLE_TOP_DIATONIC = 38;
// Bass staff lines: G2(18), B2(20), D3(22), F3(24), A3(26) -> top line A3 at y=0
const BASS_TOP_DIATONIC = 26;

function noteY(note: QuantizedScoreNote, trebleTopY: number, bassTopY: number): number {
  if (note.clef === "treble") {
    return trebleTopY + (TREBLE_TOP_DIATONIC - note.diatonicIndex) * STEP_Y;
  }
  return bassTopY + (BASS_TOP_DIATONIC - note.diatonicIndex) * STEP_Y;
}

export function SheetMusicView({ notes, title, bpm = 120 }: SheetMusicViewProps) {
  const [zoom, setZoom] = useState(1);

  const { scoreNotes, measureCount } = useMemo(
    () => quantizeNotesForSheet(notes, bpm),
    [notes, bpm]
  );

  const systemCount = Math.max(1, Math.ceil(measureCount / MEASURES_PER_SYSTEM));
  const systemWidth = 860;
  const systemHeight = 190;
  const leftMargin = 62;
  const measureWidth = (systemWidth - leftMargin - 20) / MEASURES_PER_SYSTEM;
  const totalHeight = systemCount * systemHeight + 36;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-studio-muted">
        <span>
          SHEET PREVIEW · {measureCount} measures · 4/4 · {scoreNotes.length} notes
        </span>
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out sheet music"
            className="min-h-8 min-w-8 rounded border border-studio-border bg-studio-panel px-2 text-studio-text hover:border-accent"
          >
            −
          </button>
          <span className="min-w-[44px] text-center">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in sheet music"
            className="min-h-8 min-w-8 rounded border border-studio-border bg-studio-panel px-2 text-studio-text hover:border-accent"
          >
            +
          </button>
        </div>
      </div>

      {/* Crisp Ivory Sheet Paper Container */}
      <div className="max-h-[460px] overflow-auto rounded-lg border border-hairline bg-[#FBF9F5] p-4 text-[#141312]">
        <div
          style={{
            width: `${Math.round(systemWidth * zoom)}px`,
            marginInline: "auto",
          }}
        >
          <div className="mb-2 text-center font-display text-base font-bold text-[#141312]">
            {title.replace(/\.[^/.]+$/, "")}
          </div>

          <svg
            viewBox={`0 0 ${systemWidth} ${totalHeight}`}
            width="100%"
            role="img"
            aria-label={`Grand staff sheet music preview with ${scoreNotes.length} notes across ${measureCount} measures`}
            className="block"
          >
            {Array.from({ length: systemCount }).map((_, sysIdx) => {
              const baseY = 20 + sysIdx * systemHeight;
              const trebleTopY = baseY + 18;
              const bassTopY = baseY + 102;
              const firstMeasure = sysIdx * MEASURES_PER_SYSTEM;
              const lastMeasure = Math.min(
                measureCount - 1,
                firstMeasure + MEASURES_PER_SYSTEM - 1
              );
              const measuresInRow = lastMeasure - firstMeasure + 1;
              const rowRightX = leftMargin + measuresInRow * measureWidth;

              const sysNotes = scoreNotes.filter(
                (n) => n.measureIndex >= firstMeasure && n.measureIndex <= lastMeasure
              );

              return (
                <g key={`sys-${sysIdx}`}>
                  {/* Grand staff brace line */}
                  <line
                    x1={leftMargin}
                    y1={trebleTopY}
                    x2={leftMargin}
                    y2={bassTopY + 48}
                    stroke="#141312"
                    strokeWidth="2.2"
                  />

                  {/* Treble 5 staff lines */}
                  {[0, 1, 2, 3, 4].map((lineIdx) => (
                    <line
                      key={`t-${lineIdx}`}
                      x1={leftMargin}
                      y1={trebleTopY + lineIdx * 12}
                      x2={rowRightX}
                      y2={trebleTopY + lineIdx * 12}
                      stroke="#57534E"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Bass 5 staff lines */}
                  {[0, 1, 2, 3, 4].map((lineIdx) => (
                    <line
                      key={`b-${lineIdx}`}
                      x1={leftMargin}
                      y1={bassTopY + lineIdx * 12}
                      x2={rowRightX}
                      y2={bassTopY + lineIdx * 12}
                      stroke="#57534E"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Clef symbols */}
                  <text
                    x={leftMargin + 8}
                    y={trebleTopY + 38}
                    fontSize="38"
                    fill="#141312"
                    fontFamily="serif"
                  >
                    𝄞
                  </text>
                  <text
                    x={leftMargin + 8}
                    y={bassTopY + 34}
                    fontSize="30"
                    fill="#141312"
                    fontFamily="serif"
                  >
                    𝄢
                  </text>

                  {/* Time signature on first system */}
                  {sysIdx === 0 ? (
                    <>
                      <text x={leftMargin + 34} y={trebleTopY + 20} fontSize="15" fontWeight="700" fill="#141312">4</text>
                      <text x={leftMargin + 34} y={trebleTopY + 42} fontSize="15" fontWeight="700" fill="#141312">4</text>
                      <text x={leftMargin + 34} y={bassTopY + 20} fontSize="15" fontWeight="700" fill="#141312">4</text>
                      <text x={leftMargin + 34} y={bassTopY + 42} fontSize="15" fontWeight="700" fill="#141312">4</text>
                    </>
                  ) : null}

                  {/* Measure barlines & numbers */}
                  {Array.from({ length: measuresInRow }).map((__, mOffset) => {
                    const barX = leftMargin + (mOffset + 1) * measureWidth;
                    return (
                      <g key={`bar-${mOffset}`}>
                        <text
                          x={leftMargin + mOffset * measureWidth + 6}
                          y={trebleTopY - 8}
                          fontSize="10"
                          fill="#78716C"
                          fontFamily="monospace"
                        >
                          {firstMeasure + mOffset + 1}
                        </text>
                        <line
                          x1={barX}
                          y1={trebleTopY}
                          x2={barX}
                          y2={bassTopY + 48}
                          stroke="#57534E"
                          strokeWidth={mOffset === measuresInRow - 1 && sysIdx === systemCount - 1 ? "2.5" : "1"}
                        />
                      </g>
                    );
                  })}

                  {/* Notes */}
                  {sysNotes.map((note, nIdx) => {
                    const mOffset = note.measureIndex - firstMeasure;
                    const measureStartX = leftMargin + mOffset * measureWidth;
                    const padLeft = mOffset === 0 ? (sysIdx === 0 ? 54 : 38) : 16;
                    const usableW = measureWidth - padLeft - 14;
                    const cx = measureStartX + padLeft + (note.beatInMeasure / 4) * usableW;
                    const cy = noteY(note, trebleTopY, bassTopY);
                    const isHollow = note.noteType === "whole" || note.noteType === "half";
                    const hasStem = note.noteType !== "whole";
                    const stemUp = note.clef === "treble" ? note.diatonicIndex < 34 : note.diatonicIndex < 22;

                    // Ledger line for Middle C (diatonicIndex 28)
                    const needsMiddleCLedger = note.diatonicIndex === 28;

                    return (
                      <g key={`n-${nIdx}`}>
                        {needsMiddleCLedger ? (
                          <line
                            x1={cx - 10}
                            y1={cy}
                            x2={cx + 10}
                            y2={cy}
                            stroke="#141312"
                            strokeWidth="1.1"
                          />
                        ) : null}
                        {note.alter === 1 ? (
                          <text
                            x={cx - 14}
                            y={cy + 4}
                            fontSize="12"
                            fontWeight="700"
                            fill="#D94E1F"
                          >
                            ♯
                          </text>
                        ) : null}
                        <ellipse
                          cx={cx}
                          cy={cy}
                          rx={5.5}
                          ry={4.1}
                          transform={`rotate(-18 ${cx} ${cy})`}
                          fill={isHollow ? "#FBF9F5" : "#141312"}
                          stroke="#141312"
                          strokeWidth="1.5"
                        />
                        {hasStem ? (
                          <line
                            x1={stemUp ? cx + 4.8 : cx - 4.8}
                            y1={cy}
                            x2={stemUp ? cx + 4.8 : cx - 4.8}
                            y2={stemUp ? cy - 28 : cy + 28}
                            stroke="#141312"
                            strokeWidth="1.3"
                          />
                        ) : null}
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
