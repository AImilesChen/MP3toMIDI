"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface WaveformTrimmerProps {
  waveform: number[];
  durationSec: number;
  trimStart: number;
  trimEnd: number;
  audioUrl: string | null;
  disabled?: boolean;
  onChange: (nextStart: number, nextEnd: number) => void;
}

function formatPreciseTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00.0";
  const mins = Math.floor(sec / 60);
  const rem = sec - mins * 60;
  return `${mins}:${rem.toFixed(1).padStart(4, "0")}`;
}

export function WaveformTrimmer({
  waveform,
  durationSec,
  trimStart,
  trimEnd,
  audioUrl,
  disabled = false,
  onChange,
}: WaveformTrimmerProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [dragging, setDragging] = useState<"start" | "end" | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playheadSec, setPlayheadSec] = useState(trimStart);

  const safeDuration = Math.max(0.5, durationSec);
  const startPct = Math.max(0, Math.min(100, (trimStart / safeDuration) * 100));
  const endPct = Math.max(0, Math.min(100, (trimEnd / safeDuration) * 100));
  const playheadPct = Math.max(0, Math.min(100, (playheadSec / safeDuration) * 100));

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

  const handleTogglePlaySelection = () => {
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
    <div className="space-y-3 rounded-xl border border-studio-border bg-[#141312] p-4">
      {audioUrl ? <audio ref={audioRef} src={audioUrl} preload="metadata" hidden /> : null}

      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={!audioUrl}
            onClick={handleTogglePlaySelection}
            aria-label={isPlaying ? "Stop selected audio preview" : "Play selected audio clip"}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#3F3B36] bg-[#1E1C1A] px-3.5 font-display text-xs font-semibold text-studio-text transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
          >
            {isPlaying ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="6" width="12" height="12" rx="1" />
                </svg>
                Stop Clip
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                Play Selected Clip
              </>
            )}
          </button>
          <span className="font-mono text-xs text-studio-muted">
            Drag handles on waveform to trim
          </span>
        </div>

        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            stopPlayback();
            onChange(0, Number(safeDuration.toFixed(1)));
          }}
          className="font-mono text-xs text-accent underline-offset-2 hover:underline disabled:opacity-50"
        >
          Reset Trim
        </button>
      </div>

      {/* Interactive Waveform with Dual Draggable Handles */}
      <div
        ref={trackRef}
        className="relative h-20 select-none overflow-hidden rounded-lg border border-studio-border bg-[#1C1B19] touch-none"
      >
        {/* Waveform bars */}
        <div className="flex h-full items-center gap-[2px] px-1.5" aria-hidden="true">
          {waveform.map((peak, idx) => {
            const barTime = ((idx + 0.5) / Math.max(1, waveform.length)) * safeDuration;
            const inRange = barTime >= trimStart && barTime <= trimEnd;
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

        {/* Dimmed excluded left & right overlays */}
        <div
          aria-hidden="true"
          style={{ width: `${startPct}%` }}
          className="pointer-events-none absolute inset-y-0 left-0 bg-black/55"
        />
        <div
          aria-hidden="true"
          style={{ width: `${Math.max(0, 100 - endPct)}%` }}
          className="pointer-events-none absolute inset-y-0 right-0 bg-black/55"
        />

        {/* Selected region border highlight */}
        <div
          aria-hidden="true"
          style={{ left: `${startPct}%`, width: `${Math.max(0, endPct - startPct)}%` }}
          className="pointer-events-none absolute inset-y-0 border-y-2 border-accent/80 bg-accent/10"
        />

        {/* Live playhead */}
        {isPlaying ? (
          <div
            aria-hidden="true"
            style={{ left: `${playheadPct}%` }}
            className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow"
          />
        ) : null}

        {/* Left (Start) Draggable Handle */}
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
          <span className="h-full w-[3px] bg-accent" />
          <span className="absolute flex h-7 w-4 items-center justify-center rounded-full border border-white/30 bg-accent text-[9px] font-bold text-white shadow">
            ||
          </span>
        </button>

        {/* Right (End) Draggable Handle */}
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
          <span className="h-full w-[3px] bg-accent" />
          <span className="absolute flex h-7 w-4 items-center justify-center rounded-full border border-white/30 bg-accent text-[9px] font-bold text-white shadow">
            ||
          </span>
        </button>
      </div>

      {/* Precise 3-column time readout */}
      <div className="grid grid-cols-3 gap-2 rounded-lg border border-studio-border bg-[#1A1816] px-3 py-2 text-center font-mono text-xs">
        <div>
          <span className="block text-[10px] uppercase text-studio-muted">Start</span>
          <span className="font-semibold text-studio-text">{formatPreciseTime(trimStart)}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase text-studio-muted">End</span>
          <span className="font-semibold text-studio-text">{formatPreciseTime(trimEnd)}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase text-studio-muted">Selected</span>
          <span className="font-semibold text-accent">{selectedSec.toFixed(1)}s</span>
        </div>
      </div>
    </div>
  );
}
