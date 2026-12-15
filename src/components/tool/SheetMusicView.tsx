"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { DetectedNote } from "@/lib/audio-to-midi";
import {
  formatSheetNoteLabel,
  quantizeNotesForSheet,
  type QuantizedScoreNote,
  type SheetClefMode,
  type SheetNoteLabelMode,
} from "@/lib/midi-to-sheet";
import { useLocale } from "@/i18n/LocaleContext";
import { getUiCopy } from "@/i18n/ui";

interface SheetMusicViewProps {
  notes: DetectedNote[];
  title: string;
  bpm?: number;
  zoom: number;
  playheadSec: number;
  isPlaying: boolean;
  clefMode: SheetClefMode;
  noteLabelMode: SheetNoteLabelMode;
  transposeSemitones: number;
  onSeekToSec?: (sec: number) => void;
  svgRef?: RefObject<SVGSVGElement | null>;
}

const MEASURES_PER_SYSTEM = 4;
const STEP_Y = 6; // Half-space between adjacent diatonic notes
// Treble staff lines: E4(30), G4(32), B4(34), D5(36), F5(38) -> top line F5 at y=0
const TREBLE_TOP_DIATONIC = 38;
const TREBLE_BOTTOM_DIATONIC = 30;
// Bass staff lines: G2(18), B2(20), D3(22), F3(24), A3(26) -> top line A3 at y=0
const BASS_TOP_DIATONIC = 26;
const BASS_BOTTOM_DIATONIC = 18;

function noteY(note: QuantizedScoreNote, trebleTopY: number, bassTopY: number): number {
  if (note.clef === "treble") {
    return trebleTopY + (TREBLE_TOP_DIATONIC - note.diatonicIndex) * STEP_Y;
  }
  return bassTopY + (BASS_TOP_DIATONIC - note.diatonicIndex) * STEP_Y;
}

function getLedgerLineIndices(note: QuantizedScoreNote): number[] {
  const topLine = note.clef === "treble" ? TREBLE_TOP_DIATONIC : BASS_TOP_DIATONIC;
  const bottomLine = note.clef === "treble" ? TREBLE_BOTTOM_DIATONIC : BASS_BOTTOM_DIATONIC;
  const lines: number[] = [];

  if (note.diatonicIndex > topLine + 1) {
    for (let idx = topLine + 2; idx <= note.diatonicIndex; idx += 2) {
      lines.push(idx);
    }
  } else if (note.diatonicIndex < bottomLine - 1) {
    for (let idx = bottomLine - 2; idx >= note.diatonicIndex; idx -= 2) {
      lines.push(idx);
    }
  }
  return lines;
}

export function SheetMusicView({
  notes,
  title,
  bpm = 120,
  zoom,
  playheadSec,
  isPlaying,
  clefMode,
  noteLabelMode,
  transposeSemitones,
  onSeekToSec,
  svgRef,
}: SheetMusicViewProps) {
  const ui = getUiCopy(useLocale()).midiToSheet;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastAutoScrolledSysRef = useRef<number>(-1);

  const { scoreNotes, measureCount, bpm: safeBpm } = useMemo(
    () => quantizeNotesForSheet(notes, bpm, transposeSemitones, clefMode),
    [notes, bpm, transposeSemitones, clefMode]
  );

  const secPerBeat = 60 / safeBpm;
  const currentBeat = Math.max(0, playheadSec / secPerBeat);
  const activeMeasure = Math.min(measureCount - 1, Math.floor(currentBeat / 4));
  const activeSystem = Math.floor(activeMeasure / MEASURES_PER_SYSTEM);

  const systemCount = Math.max(1, Math.ceil(measureCount / MEASURES_PER_SYSTEM));
  const systemWidth = 1040;
  const isSingleStaff = clefMode !== "grand";
  const systemHeight = isSingleStaff ? 128 : 200;
  const leftMargin = 38;
  const rightMargin = 22;
  const measureWidth = (systemWidth - leftMargin - rightMargin) / MEASURES_PER_SYSTEM;
  const topHeaderHeight = 32;
  const totalHeight = topHeaderHeight + systemCount * systemHeight + 24;

  // Smoothly keep the active system visible while playing
  useEffect(() => {
    if (!isPlaying || !containerRef.current) {
      if (!isPlaying) lastAutoScrolledSysRef.current = -1;
      return;
    }
    if (lastAutoScrolledSysRef.current === activeSystem) return;
    lastAutoScrolledSysRef.current = activeSystem;

    const container = containerRef.current;
    const targetTop = Math.max(0, (topHeaderHeight + activeSystem * systemHeight - 40) * zoom);
    if (
      targetTop < container.scrollTop ||
      targetTop + systemHeight * zoom > container.scrollTop + container.clientHeight
    ) {
      container.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }, [activeSystem, isPlaying, systemHeight, zoom]);

  const showPlayhead = isPlaying || playheadSec > 0.01;
  const cleanTitle = title.replace(/\.[^/.]+$/, "").trim() || "Untitled Score";

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-studio-muted">
        <span>
          {ui.sheetPreviewLabel} · {measureCount} {ui.measuresUnit} · 4/4 · ♩={safeBpm} ·{" "}
          {scoreNotes.length} {ui.notesUnit}
        </span>
        {onSeekToSec ? (
          <span className="text-[11px] text-studio-muted/80">{ui.clickMeasureHint}</span>
        ) : null}
      </div>

      {/* Crisp Ivory Sheet Paper Container (isolated on print via .sheet-print-area) */}
      <div
        ref={containerRef}
        className="sheet-print-area max-h-[540px] overflow-auto rounded-lg border border-hairline bg-[#FBF9F5] p-4 text-[#141312] sm:p-6"
      >
        <div
          style={{
            width: zoom === 1 ? "100%" : `${Math.round(systemWidth * zoom)}px`,
            minWidth: zoom > 1 ? `${Math.round(systemWidth * zoom)}px` : undefined,
            marginInline: "auto",
          }}
        >
          <div className="mb-1 text-center font-display text-lg font-bold tracking-tight text-[#141312]">
            {cleanTitle}
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${systemWidth} ${totalHeight}`}
            width="100%"
            role="img"
            aria-label={`${cleanTitle} — ${scoreNotes.length} ${ui.notesUnit}, ${measureCount} ${ui.measuresUnit}`}
            className="block select-none"
          >
            {/* Tempo marking */}
            <text
              x={leftMargin}
              y={18}
              fontSize="12"
              fontWeight="700"
              fill="#44403C"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              ♩ = {safeBpm}
              {transposeSemitones !== 0
                ? `  (${transposeSemitones > 0 ? `+${transposeSemitones}` : transposeSemitones} st)`
                : ""}
            </text>

            {Array.from({ length: systemCount }).map((_, sysIdx) => {
              const baseY = topHeaderHeight + sysIdx * systemHeight;
              const trebleTopY = baseY + 24;
              const bassTopY = isSingleStaff ? baseY + 24 : baseY + 112;
              const staffBottomY = isSingleStaff ? trebleTopY + 48 : bassTopY + 48;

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

              // Compute playhead X if current playhead falls in this system
              let playheadX: number | null = null;
              if (
                showPlayhead &&
                activeMeasure >= firstMeasure &&
                activeMeasure <= lastMeasure
              ) {
                const mOffset = activeMeasure - firstMeasure;
                const measureStartX = leftMargin + mOffset * measureWidth;
                const padLeft = mOffset === 0 ? (sysIdx === 0 ? 58 : 40) : 16;
                const usableW = measureWidth - padLeft - 14;
                const beatInActiveMeasure = Math.max(0, Math.min(4, currentBeat - activeMeasure * 4));
                playheadX = measureStartX + padLeft + (beatInActiveMeasure / 4) * usableW;
              }

              return (
                <g key={`sys-${sysIdx}`}>
                  {/* Clickable measure hitboxes + subtle hover/active tint */}
                  {Array.from({ length: measuresInRow }).map((__, mOffset) => {
                    const mIdx = firstMeasure + mOffset;
                    const mX = leftMargin + mOffset * measureWidth;
                    const isCurrentMeasure = showPlayhead && activeMeasure === mIdx;
                    return (
                      <rect
                        key={`hit-${mIdx}`}
                        x={mX}
                        y={trebleTopY - 14}
                        width={measureWidth}
                        height={staffBottomY - trebleTopY + 28}
                        fill={isCurrentMeasure ? "rgba(217, 78, 31, 0.055)" : "transparent"}
                        className={onSeekToSec ? "sheet-no-print cursor-pointer hover:fill-[#D94E1F]/[0.04]" : "sheet-no-print"}
                        onClick={() => {
                          if (!onSeekToSec) return;
                          onSeekToSec(mIdx * 4 * secPerBeat);
                        }}
                      />
                    );
                  })}

                  {/* Left system barline */}
                  <line
                    x1={leftMargin}
                    y1={trebleTopY}
                    x2={leftMargin}
                    y2={staffBottomY}
                    stroke="#141312"
                    strokeWidth="2.2"
                  />

                  {/* Treble 5 staff lines */}
                  {clefMode !== "bass"
                    ? [0, 1, 2, 3, 4].map((lineIdx) => (
                        <line
                          key={`t-${lineIdx}`}
                          x1={leftMargin}
                          y1={trebleTopY + lineIdx * 12}
                          x2={rowRightX}
                          y2={trebleTopY + lineIdx * 12}
                          stroke="#57534E"
                          strokeWidth="1"
                        />
                      ))
                    : null}

                  {/* Bass 5 staff lines */}
                  {clefMode !== "treble"
                    ? [0, 1, 2, 3, 4].map((lineIdx) => (
                        <line
                          key={`b-${lineIdx}`}
                          x1={leftMargin}
                          y1={bassTopY + lineIdx * 12}
                          x2={rowRightX}
                          y2={bassTopY + lineIdx * 12}
                          stroke="#57534E"
                          strokeWidth="1"
                        />
                      ))
                    : null}

                  {/* Clef symbols */}
                  {clefMode !== "bass" ? (
                    <text
                      x={leftMargin + 8}
                      y={trebleTopY + 38}
                      fontSize="38"
                      fill="#141312"
                      fontFamily="serif"
                    >
                      𝄞
                    </text>
                  ) : null}
                  {clefMode !== "treble" ? (
                    <text
                      x={leftMargin + 8}
                      y={bassTopY + 34}
                      fontSize="30"
                      fill="#141312"
                      fontFamily="serif"
                    >
                      𝄢
                    </text>
                  ) : null}

                  {/* Time signature on first system */}
                  {sysIdx === 0 ? (
                    <>
                      {clefMode !== "bass" ? (
                        <>
                          <text x={leftMargin + 36} y={trebleTopY + 20} fontSize="15" fontWeight="700" fill="#141312">4</text>
                          <text x={leftMargin + 36} y={trebleTopY + 42} fontSize="15" fontWeight="700" fill="#141312">4</text>
                        </>
                      ) : null}
                      {clefMode !== "treble" ? (
                        <>
                          <text x={leftMargin + 36} y={bassTopY + 20} fontSize="15" fontWeight="700" fill="#141312">4</text>
                          <text x={leftMargin + 36} y={bassTopY + 42} fontSize="15" fontWeight="700" fill="#141312">4</text>
                        </>
                      ) : null}
                    </>
                  ) : null}

                  {/* Measure barlines & numbers */}
                  {Array.from({ length: measuresInRow }).map((__, mOffset) => {
                    const barX = leftMargin + (mOffset + 1) * measureWidth;
                    const isFinalBar = mOffset === measuresInRow - 1 && sysIdx === systemCount - 1;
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
                        {isFinalBar ? (
                          <>
                            <line
                              x1={barX - 4}
                              y1={trebleTopY}
                              x2={barX - 4}
                              y2={staffBottomY}
                              stroke="#141312"
                              strokeWidth="1"
                            />
                            <line
                              x1={barX}
                              y1={trebleTopY}
                              x2={barX}
                              y2={staffBottomY}
                              stroke="#141312"
                              strokeWidth="3"
                            />
                          </>
                        ) : (
                          <line
                            x1={barX}
                            y1={trebleTopY}
                            x2={barX}
                            y2={staffBottomY}
                            stroke="#57534E"
                            strokeWidth="1"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Live Playhead Cursor */}
                  {playheadX !== null ? (
                    <g className="sheet-no-print" pointerEvents="none">
                      <line
                        x1={playheadX}
                        y1={trebleTopY - 12}
                        x2={playheadX}
                        y2={staffBottomY + 12}
                        stroke="#D94E1F"
                        strokeWidth="2.2"
                      />
                      <polygon
                        points={`${playheadX - 5},${trebleTopY - 14} ${playheadX + 5},${trebleTopY - 14} ${playheadX},${trebleTopY - 7}`}
                        fill="#D94E1F"
                      />
                    </g>
                  ) : null}

                  {/* Notes */}
                  {sysNotes.map((note, nIdx) => {
                    const mOffset = note.measureIndex - firstMeasure;
                    const measureStartX = leftMargin + mOffset * measureWidth;
                    const padLeft = mOffset === 0 ? (sysIdx === 0 ? 58 : 40) : 16;
                    const usableW = measureWidth - padLeft - 14;
                    const cx = measureStartX + padLeft + (note.beatInMeasure / 4) * usableW;
                    const cy = noteY(note, trebleTopY, bassTopY);

                    const isActive =
                      isPlaying && playheadSec >= note.timeSec - 0.04 && playheadSec <= note.endSec + 0.04;
                    const inkColor = isActive ? "#D94E1F" : "#141312";
                    const isHollow = note.noteType === "whole" || note.noteType === "half";
                    const hasStem = note.noteType !== "whole";
                    const hasFlag = note.noteType === "eighth";
                    const stemUp =
                      note.clef === "treble" ? note.diatonicIndex < 34 : note.diatonicIndex < 22;
                    const stemX = stemUp ? cx + 4.8 : cx - 4.8;
                    const stemEndY = stemUp ? cy - 28 : cy + 28;

                    const ledgerIndices = getLedgerLineIndices(note);
                    const noteLabel = formatSheetNoteLabel(note, noteLabelMode);

                    return (
                      <g
                        key={`n-${nIdx}`}
                        className={onSeekToSec ? "cursor-pointer" : undefined}
                        onClick={() => {
                          if (onSeekToSec) onSeekToSec(note.timeSec);
                        }}
                      >
                        {/* Active glow halo */}
                        {isActive ? (
                          <circle
                            cx={cx}
                            cy={cy}
                            r={10}
                            fill="rgba(217, 78, 31, 0.22)"
                            className="sheet-no-print"
                          />
                        ) : null}

                        {/* Complete upper & lower ledger lines */}
                        {ledgerIndices.map((lIdx) => {
                          const ly =
                            note.clef === "treble"
                              ? trebleTopY + (TREBLE_TOP_DIATONIC - lIdx) * STEP_Y
                              : bassTopY + (BASS_TOP_DIATONIC - lIdx) * STEP_Y;
                          return (
                            <line
                              key={`led-${lIdx}`}
                              x1={cx - 10}
                              y1={ly}
                              x2={cx + 10}
                              y2={ly}
                              stroke="#141312"
                              strokeWidth="1.1"
                            />
                          );
                        })}

                        {/* Sharp accidental */}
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

                        {/* Notehead */}
                        <ellipse
                          cx={cx}
                          cy={cy}
                          rx={5.5}
                          ry={4.1}
                          transform={`rotate(-18 ${cx} ${cy})`}
                          fill={isHollow ? "#FBF9F5" : inkColor}
                          stroke={inkColor}
                          strokeWidth="1.5"
                        />

                        {/* Stem */}
                        {hasStem ? (
                          <line
                            x1={stemX}
                            y1={cy}
                            x2={stemX}
                            y2={stemEndY}
                            stroke={inkColor}
                            strokeWidth="1.35"
                          />
                        ) : null}

                        {/* Eighth-note flag */}
                        {hasFlag ? (
                          <path
                            d={
                              stemUp
                                ? `M ${stemX} ${stemEndY} C ${stemX + 8} ${stemEndY + 4}, ${stemX + 10} ${stemEndY + 12}, ${stemX + 5} ${stemEndY + 18}`
                                : `M ${stemX} ${stemEndY} C ${stemX + 8} ${stemEndY - 4}, ${stemX + 10} ${stemEndY - 12}, ${stemX + 5} ${stemEndY - 18}`
                            }
                            fill="none"
                            stroke={inkColor}
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        ) : null}

                        {/* Optional beginner note label (C/D/E or Do/Re/Mi) */}
                        {noteLabel ? (
                          <text
                            x={cx}
                            y={stemUp ? cy + 15 : cy - 9}
                            textAnchor="middle"
                            fontSize="9"
                            fontWeight="700"
                            fill={isActive ? "#D94E1F" : "#78716C"}
                            fontFamily="ui-sans-serif, system-ui, sans-serif"
                          >
                            {noteLabel}
                          </text>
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
