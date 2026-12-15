"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  createSamplePianoResult,
  formatTime,
  parseMidiFile,
  type ConversionResult,
} from "@/lib/audio-to-midi";
import {
  buildMusicXml,
  transposeAndFilterNotes,
  type SheetClefMode,
  type SheetNoteLabelMode,
} from "@/lib/midi-to-sheet";
import { createMidiPlaybackController, type MidiPlaybackController } from "@/lib/midi-player";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleContext";
import { getUiCopy } from "@/i18n/ui";
import { SheetMusicView } from "./SheetMusicView";

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25] as const;

export function MidiToSheetWorkbench() {
  const ui = getUiCopy(useLocale()).midiToSheet;
  const [dragActive, setDragActive] = useState(false);
  const [midiData, setMidiData] = useState<ConversionResult | null>(null);
  const [scoreTitle, setScoreTitle] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);

  // Interactive practice & engraving controls
  const [clefMode, setClefMode] = useState<SheetClefMode>("grand");
  const [noteLabelMode, setNoteLabelMode] = useState<SheetNoteLabelMode>("off");
  const [transposeSemitones, setTransposeSemitones] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [zoom, setZoom] = useState(1);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const playerRef = useRef<MidiPlaybackController | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    playerRef.current = createMidiPlaybackController();
    return () => {
      playerRef.current?.dispose();
    };
  }, []);

  const stopPlayback = useCallback((resetHead = false) => {
    playerRef.current?.stop();
    setIsPlaying(false);
    if (resetHead) setPlayhead(0);
  }, []);

  const playableNotes = useMemo(() => {
    if (!midiData) return [];
    const filtered = transposeAndFilterNotes(midiData.notes, transposeSemitones, clefMode);
    return filtered.length > 0
      ? filtered
      : transposeAndFilterNotes(midiData.notes, transposeSemitones, "grand");
  }, [midiData, transposeSemitones, clefMode]);

  const startPlaybackFrom = useCallback(
    async (offsetSec: number, rateOverride?: number) => {
      if (!midiData || !playerRef.current) return;
      const clampedOffset = Math.max(0, Math.min(midiData.durationSec - 0.1, offsetSec));
      const rate = rateOverride ?? playbackRate;
      setPlayhead(clampedOffset);
      setIsPlaying(true);
      trackEvent("midi_preview_play", { page: "midi-to-sheet-music" });
      await playerRef.current.play(
        playableNotes,
        midiData.durationSec,
        0.8,
        (sec) => setPlayhead(sec),
        () => {
          setIsPlaying(false);
          setPlayhead(0);
        },
        { startOffsetSec: clampedOffset, playbackRate: rate }
      );
    },
    [midiData, playableNotes, playbackRate]
  );

  const handleFile = useCallback(
    async (file: File) => {
      stopPlayback(true);
      setErrorMsg(null);
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (ext !== "mid" && ext !== "midi") {
        setErrorMsg("Unsupported format. Please select a standard .mid or .midi file.");
        return;
      }
      try {
        const parsed = await parseMidiFile(file);
        setMidiData(parsed);
        setScoreTitle(parsed.fileName.replace(/\.[^/.]+$/, ""));
        setTransposeSemitones(0);
        setClefMode("grand");
        trackEvent("upload_success", { page: "midi-to-sheet-music", format: "midi" });
      } catch {
        setErrorMsg("Unable to read this MIDI file. Please verify it contains note events.");
      }
    },
    [stopPlayback]
  );

  const handleLoadSample = async () => {
    stopPlayback(true);
    setErrorMsg(null);
    trackEvent("example_click", { page: "midi-to-sheet-music", location: "workbench" });
    const sample = await createSamplePianoResult();
    setMidiData(sample);
    setScoreTitle(sample.fileName.replace(/\.[^/.]+$/, ""));
    setTransposeSemitones(0);
    setClefMode("grand");
  };

  const handleTogglePlay = async () => {
    if (!midiData) return;
    if (isPlaying) {
      stopPlayback(false);
      return;
    }
    const startAt = playhead >= midiData.durationSec - 0.15 ? 0 : playhead;
    await startPlaybackFrom(startAt);
  };

  const handleSeek = (sec: number) => {
    if (!midiData) return;
    const clamped = Math.max(0, Math.min(midiData.durationSec, sec));
    setPlayhead(clamped);
    if (isPlaying) {
      void startPlaybackFrom(clamped);
    } else {
      void startPlaybackFrom(clamped);
    }
  };

  const handleSpeedChange = (nextRate: number) => {
    setPlaybackRate(nextRate);
    if (isPlaying) {
      void startPlaybackFrom(playhead, nextRate);
    }
  };

  const handleDownloadMusicXml = () => {
    if (!midiData) return;
    const effectiveTitle = scoreTitle.trim() || midiData.fileName;
    const xml = buildMusicXml(
      midiData.notes,
      effectiveTitle,
      midiData.bpm ?? 120,
      transposeSemitones,
      clefMode
    );
    const blob = new Blob([xml], { type: "application/vnd.recordare.musicxml+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = effectiveTitle.replace(/\.[^/.]+$/, "") || "sheet-music";
    a.href = url;
    a.download = `${base}.musicxml`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: "midi-to-sheet-music" });
  };

  const handleDownloadSvg = () => {
    if (!midiData || !svgRef.current) return;
    const clone = svgRef.current.cloneNode(true) as SVGSVGElement;
    clone.querySelectorAll(".sheet-no-print").forEach((el) => el.remove());
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("width", "100%");
    bg.setAttribute("height", "100%");
    bg.setAttribute("fill", "#FFFFFF");
    clone.insertBefore(bg, clone.firstChild);

    const svgText = `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(clone)}`;
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = (scoreTitle.trim() || midiData.fileName).replace(/\.[^/.]+$/, "") || "sheet-music";
    a.href = url;
    a.download = `${base}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handlePrintSheet = () => {
    document.body.classList.add("printing-sheet");
    const cleanup = () => {
      document.body.classList.remove("printing-sheet");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
    setTimeout(cleanup, 1500);
  };

  const handleReset = () => {
    stopPlayback(true);
    setMidiData(null);
    setScoreTitle("");
    setErrorMsg(null);
    setTransposeSemitones(0);
    setClefMode("grand");
    setNoteLabelMode("off");
    setPlaybackRate(1);
    setZoom(1);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div
      id="workbench"
      className="w-full overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>{ui.statusReady}</span>
        </div>

        {midiData ? (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted hover:border-studio-text hover:text-studio-text"
          >
            {ui.loadAnother}
          </button>
        ) : null}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {errorMsg ? (
          <div role="alert" className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
            {errorMsg}
          </div>
        ) : null}

        {!midiData ? (
          <>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void handleFile(f);
              }}
              className={`flex min-h-[340px] flex-col items-center justify-center rounded-[14px] border-[1.5px] border-dashed px-6 py-14 text-center transition-colors sm:min-h-[380px] ${
                dragActive ? "border-accent bg-[#241E1B]" : "border-[#44403C] bg-[#1A1816] hover:border-accent/70"
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#322F2B] bg-[#221F1C] text-accent">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <p className="mb-2 font-display text-xl font-bold text-studio-text sm:text-2xl">
                {ui.dropTitle}
              </p>
              <p className="mb-5 font-mono text-xs text-studio-muted">
                {ui.dropSub}
              </p>
              <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-[#D6D3D1]">
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MID</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MIDI</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">MusicXML</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.SVG</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">{ui.pdfBadge}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
                  {ui.selectMidi}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".mid,.midi,audio/midi"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleFile(f);
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => void handleLoadSample()}
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-6 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  {ui.loadSample}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-studio-border bg-[#1B1917] px-4 py-3 text-xs text-studio-muted">
              {ui.localNotice}
            </div>
          </>
        ) : (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-4 sm:p-5">
            {/* Interactive Score Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-studio-border bg-studio-panel px-3.5 py-3">
              {/* Editable Score Title */}
              <input
                type="text"
                value={scoreTitle}
                onChange={(e) => setScoreTitle(e.target.value)}
                placeholder={ui.titlePlaceholder}
                aria-label={ui.titlePlaceholder}
                className="min-h-9 w-full rounded-md border border-studio-border bg-studio px-3 font-display text-sm font-semibold text-studio-text placeholder:text-studio-muted/60 focus:border-accent focus:outline-none sm:w-52"
              />

              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                {/* Staff Mode */}
                <div className="inline-flex items-center gap-1 rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                  <span className="px-1.5 text-[11px] text-studio-muted">{ui.staffLabel}</span>
                  {(
                    [
                      ["grand", ui.staffGrand],
                      ["treble", ui.staffTreble],
                      ["bass", ui.staffBass],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        stopPlayback(false);
                        setClefMode(mode);
                      }}
                      className={`min-h-7 rounded px-2 text-[11px] transition-colors ${
                        clefMode === mode
                          ? "bg-accent font-semibold text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Note Labels */}
                <div className="inline-flex items-center gap-1 rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                  <span className="px-1.5 text-[11px] text-studio-muted">{ui.noteNamesLabel}</span>
                  {(
                    [
                      ["off", ui.noteNamesOff],
                      ["letter", "C D E"],
                      ["solfege", "Do Re"],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setNoteLabelMode(mode)}
                      className={`min-h-7 rounded px-2 text-[11px] transition-colors ${
                        noteLabelMode === mode
                          ? "bg-accent font-semibold text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Transpose */}
                <div className="inline-flex items-center gap-1 rounded-lg border border-studio-border bg-studio px-1.5 py-0.5 font-mono">
                  <span className="text-[11px] text-studio-muted">{ui.transposeLabel}</span>
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setTransposeSemitones((t) => Math.max(-6, t - 1));
                    }}
                    aria-label="Transpose down"
                    className="h-7 w-7 rounded text-studio-text hover:bg-studio-panel"
                  >
                    −
                  </button>
                  <span className="min-w-[26px] text-center text-[11px] text-studio-text">
                    {transposeSemitones > 0 ? `+${transposeSemitones}` : transposeSemitones}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setTransposeSemitones((t) => Math.min(6, t + 1));
                    }}
                    aria-label="Transpose up"
                    className="h-7 w-7 rounded text-studio-text hover:bg-studio-panel"
                  >
                    +
                  </button>
                </div>

                {/* Zoom */}
                <div className="inline-flex items-center gap-1 rounded-lg border border-studio-border bg-studio px-1 py-0.5 font-mono">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                    aria-label="Zoom out"
                    className="h-7 w-7 rounded text-studio-text hover:bg-studio-panel"
                  >
                    −
                  </button>
                  <span className="min-w-[38px] text-center text-[11px] text-studio-muted">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                    aria-label="Zoom in"
                    className="h-7 w-7 rounded text-studio-text hover:bg-studio-panel"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Live Interactive Sheet Paper */}
            <SheetMusicView
              notes={midiData.notes}
              title={scoreTitle || midiData.fileName}
              bpm={midiData.bpm ?? 120}
              zoom={zoom}
              playheadSec={playhead}
              isPlaying={isPlaying}
              clefMode={clefMode}
              noteLabelMode={noteLabelMode}
              transposeSemitones={transposeSemitones}
              onSeekToSec={handleSeek}
              svgRef={svgRef}
            />

            {/* Synchronized Player & Export Bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-studio-border bg-studio-panel p-3.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleTogglePlay()}
                  aria-label={isPlaying ? "Stop MIDI" : "Play MIDI"}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#3F3B36] bg-[#24211E] text-studio-text transition-colors hover:border-accent hover:text-accent"
                >
                  {isPlaying ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="1" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </button>

                <div className="flex min-w-[180px] flex-1 items-center gap-2.5 sm:min-w-[230px]">
                  <span className="font-mono text-xs text-studio-muted">
                    {formatTime(playhead)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(0.1, midiData.durationSec)}
                    step={0.05}
                    value={Math.min(playhead, midiData.durationSec)}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setPlayhead(next);
                      if (isPlaying) void startPlaybackFrom(next);
                    }}
                    aria-label={ui.listenWhileReading}
                    className="h-1.5 w-full cursor-pointer accent-[#D94E1F]"
                  />
                  <span className="font-mono text-xs text-studio-muted">
                    {formatTime(midiData.durationSec)}
                  </span>
                </div>

                {/* Playback Speed */}
                <div className="inline-flex items-center gap-1 rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                  <span className="px-1.5 text-[11px] text-studio-muted">{ui.speedLabel}</span>
                  {SPEED_OPTIONS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => handleSpeedChange(spd)}
                      className={`min-h-7 rounded px-2 text-[11px] transition-colors ${
                        playbackRate === spd
                          ? "bg-accent font-semibold text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {spd}×
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadMusicXml}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-accent px-4 font-display text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:flex-none"
                >
                  {ui.downloadMusicXml}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#3F3B36] px-3.5 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:flex-none"
                >
                  {ui.downloadSvg}
                </button>
                <button
                  type="button"
                  onClick={handlePrintSheet}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#3F3B36] px-4 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:flex-none"
                >
                  {ui.printPdf}
                </button>
              </div>
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              {ui.resultFootnote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
