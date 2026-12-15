"use client";

import { useMemo, useState } from "react";
import type { DetectedNote } from "@/lib/audio-to-midi";
import { midiNumberToNoteName } from "@/lib/audio-to-midi";
import { useLocale } from "@/i18n/LocaleContext";
import type { Locale } from "@/i18n/config";

const ROLL_LABELS: Record<Locale, { title: string; notes: string; fit: string }> = {
  en: { title: "PIANO ROLL", notes: "notes", fit: "Fit" },
  zh: { title: "钢琴卷帘", notes: "个音符", fit: "适配" },
  fr: { title: "PIANO ROLL", notes: "notes", fit: "Ajuster" },
  de: { title: "PIANO ROLL", notes: "Noten", fit: "Anpassen" },
  es: { title: "PIANO ROLL", notes: "notas", fit: "Ajustar" },
  ja: { title: "ピアノロール", notes: "音符", fit: "全体" },
  ko: { title: "피아노 롤", notes: "음표", fit: "맞춤" },
  pt: { title: "PIANO ROLL", notes: "notas", fit: "Ajustar" },
  ru: { title: "PIANO ROLL", notes: "нот", fit: "Вместить" },
  it: { title: "PIANO ROLL", notes: "note", fit: "Adatta" },
  id: { title: "PIANO ROLL", notes: "not", fit: "Pas" },
  vi: { title: "PIANO ROLL", notes: "nốt", fit: "Vừa khung" },
  th: { title: "เปียโนโรล", notes: "โน้ต", fit: "พอดีจอ" },
  tr: { title: "PIANO ROLL", notes: "nota", fit: "Sığdır" },
  "zh-TW": { title: "鋼琴捲簾", notes: "個音符", fit: "適配" },
};

interface PianoRollProps {
  notes: DetectedNote[];
  durationSec: number;
  currentTimeSec: number;
  /** Optional MIDI split point (e.g. 60 = C4) to color Right Hand (orange) vs Left Hand (sky blue) */
  splitMidi?: number;
}

const BLACK_KEY_INDICES = new Set([1, 3, 6, 8, 10]);
const TARGET_ROLL_HEIGHT = 276;

export function PianoRoll({
  notes,
  durationSec,
  currentTimeSec,
  splitMidi,
}: PianoRollProps) {
  const rollUi = ROLL_LABELS[useLocale()];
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
    const paddedMin = Math.max(21, min - 1);
    const paddedMax = Math.min(108, Math.max(paddedMin + 11, max + 1));
    return {
      minMidi: paddedMin,
      maxMidi: paddedMax,
      rowCount: paddedMax - paddedMin + 1,
    };
  }, [notes]);

  // Auto-fit all pitches vertically so zero vertical scrollbar is needed
  const rowHeight = Math.max(4, Math.min(14, TARGET_ROLL_HEIGHT / rowCount));
  const totalHeight = Math.round(rowCount * rowHeight);
  const safeDuration = Math.max(0.5, durationSec);
  const baseCanvasWidth = 600;
  const viewWidth = baseCanvasWidth;
  const playheadX = Math.max(
    0,
    Math.min(viewWidth, (currentTimeSec / safeDuration) * viewWidth)
  );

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
            ? `${hoveredNote.name} · ${hoveredNote.time.toFixed(2)}s (${hoveredNote.duration.toFixed(2)}s)`
            : `${rollUi.title} · ${notes.length} ${rollUi.notes} · ${midiNumberToNoteName(minMidi)}–${midiNumberToNoteName(maxMidi)}`}
        </span>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            aria-label="Zoom out Piano Roll"
            disabled={zoom <= 1}
            className="min-h-7 min-w-7 rounded border border-studio-border bg-studio-panel px-1.5 text-studio-text hover:border-accent disabled:opacity-40"
          >
            −
          </button>
          <span className="min-w-[40px] text-center text-[11px]">
            {zoom === 1 ? rollUi.fit : `${Math.round(zoom * 100)}%`}
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
            aria-label="Zoom in Piano Roll"
            disabled={zoom >= 3}
            className="min-h-7 min-w-7 rounded border border-studio-border bg-studio-panel px-1.5 text-studio-text hover:border-accent disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      {/* Zero vertical scroll: all detected notes visible at a glance */}
      <div className="grid grid-cols-[36px_1fr] overflow-hidden rounded-lg border border-studio-border bg-[#191816]">
        {/* Auto-scaled Piano Keys */}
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
                className={`flex items-center justify-end border-b border-[#1A1816]/60 pr-1 font-mono text-[8px] leading-none ${
                  isBlack
                    ? "w-6 bg-[#141312] text-studio-muted"
                    : "w-full bg-[#FBF9F5] text-[#57534E]"
                }`}
              >
                {isC && rowHeight >= 7 ? midiNumberToNoteName(midi) : ""}
              </div>
            );
          })}
        </div>

        {/* Auto-fit horizontally at zoom=1; scrolls horizontally only when zoomed in */}
        <div className={zoom > 1 ? "overflow-x-auto" : "overflow-hidden"}>
          <svg
            viewBox={`0 0 ${viewWidth} ${totalHeight}`}
            preserveAspectRatio="none"
            style={{
              width: zoom === 1 ? "100%" : `${Math.round(zoom * 100)}%`,
              height: `${totalHeight}px`,
            }}
            className="block"
            role="img"
            aria-label={`Piano roll showing all ${notes.length} detected MIDI notes`}
          >
            {/* Horizontal pitch rows */}
            {pitches.map((midi, idx) => {
              const isBlack = BLACK_KEY_INDICES.has(midi % 12);
              return (
                <rect
                  key={`row-${midi}`}
                  x={0}
                  y={idx * rowHeight}
                  width={viewWidth}
                  height={rowHeight}
                  fill={isBlack ? "#151412" : "#1C1B19"}
                  stroke="#24221F"
                  strokeWidth="0.5"
                />
              );
            })}

            {/* Vertical time grid lines */}
            {Array.from({ length: Math.min(32, Math.ceil(safeDuration) + 1) }).map(
              (_, i) => {
                const secStep = safeDuration > 24 ? Math.ceil(safeDuration / 16) : 1;
                const sec = i * secStep;
                if (sec > safeDuration) return null;
                const x = (sec / safeDuration) * viewWidth;
                return (
                  <line
                    key={`sec-${sec}`}
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={totalHeight}
                    stroke={i % 4 === 0 ? "#33302C" : "#24221F"}
                    strokeWidth="1"
                  />
                );
              }
            )}

            {/* Optional Right / Left hand split guide line */}
            {typeof splitMidi === "number" &&
              splitMidi > minMidi &&
              splitMidi <= maxMidi && (
                <line
                  x1={0}
                  y1={(maxMidi - splitMidi + 1) * rowHeight}
                  x2={viewWidth}
                  y2={(maxMidi - splitMidi + 1) * rowHeight}
                  stroke="#38BDF8"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              )}

            {/* Note blocks */}
            {notes.map((note, idx) => {
              const rowIdx = maxMidi - note.midi;
              const x = (note.time / safeDuration) * viewWidth;
              const y = rowIdx * rowHeight + 0.5;
              const w = Math.max(4, (note.duration / safeDuration) * viewWidth);
              const h = Math.max(3, rowHeight - 1);
              const isActive =
                currentTimeSec >= note.time &&
                currentTimeSec <= note.time + note.duration;
              const isLeftHand = typeof splitMidi === "number" && note.midi < splitMidi;
              const fillColor = isLeftHand
                ? isActive
                  ? "#7DD3FC"
                  : "#38BDF8"
                : isActive
                  ? "#F59E0B"
                  : "#D94E1F";

              return (
                <rect
                  key={`n-${idx}-${note.midi}-${note.time}`}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx={2}
                  fill={fillColor}
                  opacity={Math.max(0.65, note.velocity)}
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
              strokeWidth="1.75"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
