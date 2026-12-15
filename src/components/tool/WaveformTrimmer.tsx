"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/LocaleContext";
import type { Locale } from "@/i18n/config";

const TRIM_LABEL: Record<Locale, string> = {
  en: "Trim",
  zh: "裁剪",
  fr: "Couper",
  de: "Trimmen",
  es: "Recortar",
  ja: "トリミング",
  ko: "자르기",
  pt: "Cortar",
  ru: "Обрезать",
  it: "Ritaglia",
  id: "Potong",
  vi: "Cắt đoạn",
  th: "ตัดช่วง",
  tr: "Kırp",
  "zh-TW": "裁切",
};

interface WaveformTrimmerProps {
  fileName: string;
  waveform: number[];
  durationSec: number;
  trimStart: number;
  trimEnd: number;
  audioUrl: string | null;
  disabled?: boolean;
  onChange: (nextStart: number, nextEnd: number) => void;
  onRemove: () => void;
}

function formatPreciseTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00.0";
  const mins = Math.floor(sec / 60);
  const rem = sec - mins * 60;
  return `${mins}:${rem.toFixed(1).padStart(4, "0")}`;
}

function formatShortTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function WaveformTrimmer({
  fileName,
  waveform,
  durationSec,
  trimStart,
  trimEnd,
  audioUrl,
  disabled = false,
  onChange,
  onRemove,
}: WaveformTrimmerProps) {
  const locale = useLocale();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [trimActive, setTrimActive] = useState(true);
  const [dragging, setDragging] = useState<"start" | "end" | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playheadSec, setPlayheadSec] = useState(trimStart);

  const safeDuration = Math.max(0.5, durationSec);
  const startPct = Math.max(0, Math.min(100, (trimStart / safeDuration) * 100));
  const endPct = Math.max(0, Math.min(100, (trimEnd / safeDuration) * 100));
  const playheadPct = Math.max(0, Math.min(100, (playheadSec / safeDuration) * 100));
  const isTrimmed = trimStart > 0.1 || trimEnd < safeDuration - 0.1;

  const stopPlayback = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    return () => stopPlayback();
  }, [stopPlayback, audioUrl]);

  useEffect(() => {
    if (!isPlaying) {
      setPlayheadSec(trimStart);
    }
  }, [trimStart, isPlaying]);

  const clientXToSec = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return 0;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      return Number((ratio * safeDuration).toFixed(1));
    },
    [safeDuration]
  );

  useEffect(() => {
    if (!dragging) return;
    const onPointerMove = (e: PointerEvent) => {
      const sec = clientXToSec(e.clientX);
      if (dragging === "start") {
        const clamped = Math.max(0, Math.min(sec, Number((trimEnd - 0.5).toFixed(1))));
        onChange(clamped, trimEnd);
      } else {
        const clamped = Math.min(
          safeDuration,
          Math.max(sec, Number((trimStart + 0.5).toFixed(1)))
        );
        onChange(trimStart, clamped);
      }
    };
    const onPointerUp = () => setDragging(null);

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [dragging, clientXToSec, trimStart, trimEnd, safeDuration, onChange]);

  const handleTogglePlay = () => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;

    if (isPlaying) {
      stopPlayback();
      return;
    }

    el.currentTime = trimStart;
    void el.play().catch(() => undefined);
    setIsPlaying(true);

    const tick = () => {
      if (!audioRef.current) return;
      const cur = audioRef.current.currentTime;
      setPlayheadSec(cur);
      if (cur >= trimEnd || audioRef.current.paused) {
        stopPlayback();
        setPlayheadSec(trimStart);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const selectedSec = Math.max(0, trimEnd - trimStart);

  return (
    <div className="space-y-3 rounded-xl border border-studio-border bg-[#1A1816] p-4">
      {audioUrl ? <audio ref={audioRef} src={audioUrl} preload="metadata" hidden /> : null}

      {/* Compact Top Bar: Circle Play + Filename + Icon Controls */}
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            disabled={!audioUrl}
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2A2724] text-studio-text transition-colors hover:bg-accent hover:text-white disabled:opacity-50"
          >
            {isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-0.5">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            )}
          </button>

          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-studio-text">
              {fileName}
            </p>
            <p className="font-mono text-[11px] text-studio-muted">
              {formatShortTime(playheadSec)} / {formatShortTime(safeDuration)}
            </p>
          </div>
        </div>

        {/* Action Icons: Trim Scissors, Reset, Delete */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setTrimActive((v) => !v)}
            title="Toggle Trim Handles"
            aria-pressed={trimActive}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs transition-colors ${
              trimActive
                ? "border-accent/60 bg-accent/15 text-accent"
                : "border-studio-border bg-studio text-studio-muted hover:text-studio-text"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <line x1="20" y1="4" x2="8.12" y2="15.88" />
              <line x1="14.47" y1="14.48" x2="20" y2="20" />
              <line x1="8.12" y1="8.12" x2="12" y2="12" />
            </svg>
            <span>{TRIM_LABEL[locale]}</span>
          </button>

          {isTrimmed ? (
            <button
              type="button"
              disabled={disabled}
              title="Reset trim"
              aria-label="Reset trim"
              onClick={() => {
                stopPlayback();
                onChange(0, Number(safeDuration.toFixed(1)));
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-studio-border bg-studio text-studio-muted transition-colors hover:text-studio-text disabled:opacity-50"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          ) : null}

          <button
            type="button"
            disabled={disabled}
            title="Remove audio"
            aria-label="Remove audio"
            onClick={() => {
              stopPlayback();
              onRemove();
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-studio-border bg-studio text-studio-muted transition-colors hover:border-red-500/50 hover:text-red-400 disabled:opacity-50"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Waveform Canvas with Unclipped Horizontal Padding for Handles */}
      <div className="px-2.5">
        <div
          ref={trackRef}
          className="relative h-24 select-none rounded-lg bg-[#121110] touch-none"
        >
          {/* Waveform bars */}
          <div className="flex h-full items-center gap-[2px] overflow-hidden rounded-lg px-1" aria-hidden="true">
            {waveform.map((peak, idx) => {
              const barTime = ((idx + 0.5) / Math.max(1, waveform.length)) * safeDuration;
              const inRange = !trimActive || (barTime >= trimStart && barTime <= trimEnd);
              return (
                <span
                  key={idx}
                  style={{ height: `${Math.max(14, Math.round(peak * 86))}%` }}
                  className={`flex-1 rounded-sm transition-colors ${
                    inRange ? "bg-amber-500" : "bg-[#383430]"
                  }`}
                />
              );
            })}
          </div>

          {trimActive ? (
            <>
              {/* Dimmed excluded areas */}
              <div
                aria-hidden="true"
                style={{ width: `${startPct}%` }}
                className="pointer-events-none absolute inset-y-0 left-0 rounded-l-lg bg-black/55"
              />
              <div
                aria-hidden="true"
                style={{ width: `${Math.max(0, 100 - endPct)}%` }}
                className="pointer-events-none absolute inset-y-0 right-0 rounded-r-lg bg-black/55"
              />

              {/* Highlighted trim frame */}
              <div
                aria-hidden="true"
                style={{
                  left: `${startPct}%`,
                  width: `${Math.max(0, endPct - startPct)}%`,
                }}
                className="pointer-events-none absolute inset-y-0 border-y-2 border-accent/90 bg-accent/10"
              />

              {/* Left (Start) Handle — completely visible, never clipped */}
              <button
                type="button"
                role="slider"
                aria-label="Trim start time"
                aria-valuemin={0}
                aria-valuemax={Number((trimEnd - 0.5).toFixed(1))}
                aria-valuenow={trimStart}
                disabled={disabled}
                onPointerDown={(e) => {
                  e.preventDefault();
                  stopPlayback();
                  setDragging("start");
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    onChange(Math.max(0, Number((trimStart - 0.5).toFixed(1))), trimEnd);
                  } else if (e.key === "ArrowRight") {
                    onChange(
                      Math.min(Number((trimEnd - 0.5).toFixed(1)), Number((trimStart + 0.5).toFixed(1))),
                      trimEnd
                    );
                  }
                }}
                style={{ left: `${startPct}%` }}
                className="absolute inset-y-0 z-10 flex w-6 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-none"
              >
                <span className="h-full w-[3px] rounded-full bg-accent" />
                <span className="absolute flex h-8 w-4.5 items-center justify-center rounded-md border border-white/40 bg-accent text-[10px] font-bold text-white shadow-md">
                  ||
                </span>
              </button>

              {/* Right (End) Handle — completely visible, never clipped */}
              <button
                type="button"
                role="slider"
                aria-label="Trim end time"
                aria-valuemin={Number((trimStart + 0.5).toFixed(1))}
                aria-valuemax={Number(safeDuration.toFixed(1))}
                aria-valuenow={trimEnd}
                disabled={disabled}
                onPointerDown={(e) => {
                  e.preventDefault();
                  stopPlayback();
                  setDragging("end");
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    onChange(
                      trimStart,
                      Math.max(Number((trimStart + 0.5).toFixed(1)), Number((trimEnd - 0.5).toFixed(1)))
                    );
                  } else if (e.key === "ArrowRight") {
                    onChange(trimStart, Math.min(safeDuration, Number((trimEnd + 0.5).toFixed(1))));
                  }
                }}
                style={{ left: `${endPct}%` }}
                className="absolute inset-y-0 z-10 flex w-6 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-none"
              >
                <span className="h-full w-[3px] rounded-full bg-accent" />
                <span className="absolute flex h-8 w-4.5 items-center justify-center rounded-md border border-white/40 bg-accent text-[10px] font-bold text-white shadow-md">
                  ||
                </span>
              </button>
            </>
          ) : null}

          {/* Live playhead */}
          {isPlaying ? (
            <div
              aria-hidden="true"
              style={{ left: `${playheadPct}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white shadow"
            />
          ) : null}
        </div>
      </div>

      {/* Minimal 1-Line Trim Range Footer */}
      {trimActive ? (
        <div className="flex items-center justify-between px-1 font-mono text-xs text-studio-muted">
          <span>
            {formatPreciseTime(trimStart)} – {formatPreciseTime(trimEnd)}
          </span>
          <span className="font-semibold text-accent">{selectedSec.toFixed(1)}s</span>
        </div>
      ) : null}
    </div>
  );
}
