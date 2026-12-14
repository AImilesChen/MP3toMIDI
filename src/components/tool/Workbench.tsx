"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  createSamplePianoResult,
  decodeAudioFile,
  extractWaveformPeaks,
  formatTime,
  transcribeAudioSegment,
  type ConversionPhase,
  type ConversionResult,
} from "@/lib/audio-to-midi";
import { createMidiPlaybackController, type MidiPlaybackController } from "@/lib/midi-player";
import { trackEvent } from "@/lib/analytics";
import { PianoRoll } from "./PianoRoll";

interface WorkbenchProps {
  pageId: "home" | "wav-to-midi" | "audio-to-midi";
  acceptAttr?: string;
  formatLabel?: string;
  ctaLabel?: string;
}

const MAX_FILE_SIZE_MB = 50;
const RECOMMENDED_MAX_SEC = 120;

const PHASE_LABELS: Record<ConversionPhase, string> = {
  idle: "LOCAL ENGINE · READY",
  processing_audio: "DECODING & RESAMPLING AUDIO LOCALLY...",
  loading_model: "LOADING OPEN-SOURCE NOTE MODEL (CACHED AFTER FIRST USE)...",
  converting_notes: "DETECTING PITCHES & NOTE TIMING...",
  generating_midi: "BUILDING STANDARD .MID FILE...",
  completed: "CONVERSION COMPLETE · READY TO PREVIEW",
  failed: "CONVERSION STOPPED · RETRY AVAILABLE",
};

export function Workbench({
  pageId,
  acceptAttr = ".mp3,.wav,audio/mpeg,audio/wav",
  formatLabel = "MP3 · WAV (PCM) · Best on 15s–120s solo clips",
  ctaLabel = "Select MP3 / WAV to Convert",
}: WorkbenchProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [waveform, setWaveform] = useState<number[]>([]);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);

  const [phase, setPhase] = useState<ConversionPhase>("idle");
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ConversionResult | null>(null);

  const [isPlayingMidi, setIsPlayingMidi] = useState(false);
  const [midiPlayhead, setMidiPlayhead] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const playerRef = useRef<MidiPlaybackController | null>(null);

  useEffect(() => {
    playerRef.current = createMidiPlaybackController();
    return () => {
      playerRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const stopMidiPlayback = useCallback(() => {
    playerRef.current?.stop();
    setIsPlayingMidi(false);
    setMidiPlayhead(0);
  }, []);

  const handleFile = useCallback(
    async (file: File) => {
      stopMidiPlayback();
      setErrorMsg(null);
      setResult(null);
      setPhase("idle");
      setProgressPct(null);

      trackEvent("upload_started", { page: pageId });

      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isSupportedType =
        ext === "mp3" ||
        ext === "wav" ||
        file.type === "audio/mpeg" ||
        file.type === "audio/wav" ||
        file.type === "audio/x-wav";

      if (!isSupportedType) {
        setErrorMsg(
          "Unsupported file format. Please choose a standard MP3 or WAV (PCM) file."
        );
        return;
      }

      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setErrorMsg(
          `File exceeds ${MAX_FILE_SIZE_MB} MB browser limit. Choose a smaller clip or trim it first.`
        );
        return;
      }

      try {
        const decoded = await decodeAudioFile(file);
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const nextUrl = URL.createObjectURL(file);

        setSelectedFile(file);
        setAudioUrl(nextUrl);
        setAudioBuffer(decoded);
        setWaveform(extractWaveformPeaks(decoded, 72));
        setTrimStart(0);
        setTrimEnd(Number(Math.min(decoded.duration, decoded.duration).toFixed(1)));

        trackEvent("upload_success", { page: pageId, format: ext || "audio" });
      } catch (err) {
        const code = err instanceof Error ? err.message : "";
        if (code === "EMPTY_FILE") {
          setErrorMsg("This file appears to be empty. Please choose a valid MP3 or WAV file.");
        } else {
          setErrorMsg(
            "Unable to decode this audio file in your browser. Please verify it is an undamaged MP3 or PCM WAV file."
          );
        }
      }
    },
    [audioUrl, pageId, stopMidiPlayback]
  );

  const handleConvert = async () => {
    if (!audioBuffer || !selectedFile) return;
    stopMidiPlayback();
    setErrorMsg(null);

    if (trimStart > 0 || trimEnd < audioBuffer.duration - 0.5) {
      trackEvent("trim_used", { page: pageId });
    }
    trackEvent("conversion_started", { page: pageId });

    try {
      const output = await transcribeAudioSegment(
        audioBuffer,
        trimStart,
        trimEnd,
        selectedFile.name,
        setPhase,
        setProgressPct
      );
      setResult(output);
      trackEvent("conversion_success", { page: pageId });
      trackEvent("piano_roll_view", { page: pageId });
    } catch (err) {
      setPhase("failed");
      setProgressPct(null);
      trackEvent("conversion_failed", { page: pageId });

      const msg = err instanceof Error ? err.message : "";
      if (msg === "NO_NOTES_DETECTED") {
        setErrorMsg(
          "No clear musical notes were detected in this clip. Try a cleaner solo instrument or vocal section with less background noise."
        );
      } else {
        setErrorMsg(
          "Conversion stopped. Your file is still loaded—try trimming to a shorter 15–120 second clip or click Convert again."
        );
      }
    }
  };

  const handleLoadSample = async () => {
    stopMidiPlayback();
    setErrorMsg(null);
    trackEvent("example_click", { page: pageId, location: "workbench" });
    const sample = await createSamplePianoResult();
    setResult(sample);
    setPhase("completed");
    trackEvent("piano_roll_view", { page: pageId });
  };

  const handleTogglePlayMidi = async () => {
    if (!result || !playerRef.current) return;
    if (isPlayingMidi) {
      stopMidiPlayback();
      return;
    }
    setIsPlayingMidi(true);
    trackEvent("midi_preview_play", { page: pageId });
    await playerRef.current.play(
      result.notes,
      result.durationSec,
      volume,
      (sec) => setMidiPlayhead(sec),
      () => {
        setIsPlayingMidi(false);
        setMidiPlayhead(0);
      }
    );
  };

  const handleDownloadMidi = () => {
    if (!result) return;
    const copy = new Uint8Array(result.midiBytes.byteLength);
    copy.set(result.midiBytes);
    const blob = new Blob([copy], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = result.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: pageId });
  };

  const handleResetAll = () => {
    stopMidiPlayback();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setSelectedFile(null);
    setAudioUrl(null);
    setAudioBuffer(null);
    setWaveform([]);
    setTrimStart(0);
    setTrimEnd(0);
    setResult(null);
    setErrorMsg(null);
    setPhase("idle");
    setProgressPct(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isBusy =
    phase === "processing_audio" ||
    phase === "loading_model" ||
    phase === "converting_notes" ||
    phase === "generating_midi";

  const selectedDuration = Math.max(0, trimEnd - trimStart);
  const isLongClip = selectedDuration > RECOMMENDED_MAX_SEC;

  const fileSizeLabel = useMemo(() => {
    if (!selectedFile) return "";
    const mb = selectedFile.size / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(2)} MB` : `${Math.round(selectedFile.size / 1024)} KB`;
  }, [selectedFile]);

  return (
    <div
      id="workbench"
      aria-label="MP3 to MIDI Converter Workbench"
      className="mx-auto w-full max-w-[1080px] overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      {/* Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full ${
              phase === "failed"
                ? "bg-red-500"
                : isBusy
                ? "animate-pulse bg-amber-400"
                : "bg-emerald-500"
            }`}
          />
          <span className="break-words">
            {PHASE_LABELS[phase]}
            {phase === "converting_notes" && progressPct !== null
              ? ` ${progressPct}%`
              : ""}
          </span>
        </div>

        {(selectedFile || result) && !isBusy ? (
          <button
            type="button"
            onClick={handleResetAll}
            className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted transition-colors hover:border-studio-text hover:text-studio-text"
          >
            Start New File
          </button>
        ) : null}
      </div>

      {/* Main Workbench Body */}
      <div className="space-y-5 p-5 sm:p-6">
        {errorMsg ? (
          <div
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
          >
            {errorMsg}
          </div>
        ) : null}

        {/* State 1: Empty Dropzone */}
        {!selectedFile && !result ? (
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
                const dropped = e.dataTransfer.files?.[0];
                if (dropped) void handleFile(dropped);
              }}
              className={`rounded-[14px] border-[1.5px] border-dashed px-6 py-10 text-center transition-colors ${
                dragActive
                  ? "border-accent bg-[#241E1B]"
                  : "border-[#44403C] bg-[#1A1816] hover:border-accent/80"
              }`}
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl border border-[#36322E] bg-[#262320] text-accent"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <p className="mb-1.5 font-display text-lg font-semibold text-studio-text">
                Drop your MP3 or WAV file here, or click to choose a file
              </p>
              <p className="mb-6 font-mono text-xs text-studio-muted">{formatLabel}</p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
                  {ctaLabel}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={acceptAttr}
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
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg border border-[#3F3B36] bg-transparent px-5 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  Load Sample Preview
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-lg border border-studio-border bg-[#1B1917] px-4 py-3 text-xs text-studio-muted">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-emerald-500" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>Processed locally in your browser. Your audio never leaves your device.</span>
            </div>
          </>
        ) : null}

        {/* State 2: File Loaded -> Audio Trimmer & Convert */}
        {selectedFile && audioBuffer ? (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="break-all rounded-md border border-studio-border bg-[#24211E] px-2.5 py-1 text-studio-text">
                {selectedFile.name}
              </span>
              <span className="text-studio-muted">
                {fileSizeLabel} · Total {formatTime(audioBuffer.duration)}
              </span>
            </div>

            {audioUrl ? (
              <audio
                ref={audioElRef}
                controls
                src={audioUrl}
                className="h-10 w-full rounded"
              />
            ) : null}

            {/* Visual Waveform + Trim Controls */}
            <div className="space-y-3 rounded-lg border border-studio-border bg-[#141312] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-studio-muted">
                <span>
                  AUDIO TRIMMER: {formatTime(trimStart)} – {formatTime(trimEnd)} (Selected{" "}
                  {selectedDuration.toFixed(1)}s)
                </span>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => {
                    setTrimStart(0);
                    setTrimEnd(Number(audioBuffer.duration.toFixed(1)));
                  }}
                  className="text-accent underline-offset-2 hover:underline disabled:opacity-50"
                >
                  Reset Range
                </button>
              </div>

              <div
                aria-hidden="true"
                className="flex h-12 items-center gap-[3px] overflow-hidden rounded bg-[#1C1B19] px-2"
              >
                {waveform.map((peak, idx) => {
                  const barTime = (idx / waveform.length) * audioBuffer.duration;
                  const active = barTime >= trimStart && barTime <= trimEnd;
                  return (
                    <span
                      key={idx}
                      style={{ height: `${Math.round(peak * 90)}%` }}
                      className={`flex-1 rounded-sm ${
                        active ? "bg-amber-500" : "bg-[#3F3A36]"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-xs text-studio-muted">
                  <span>Start ({formatTime(trimStart)})</span>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(0.5, Number((trimEnd - 0.5).toFixed(1)))}
                    step={0.5}
                    value={trimStart}
                    disabled={isBusy}
                    onChange={(e) => setTrimStart(Number(e.target.value))}
                    className="h-6 w-full accent-accent"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-studio-muted">
                  <span>End ({formatTime(trimEnd)})</span>
                  <input
                    type="range"
                    min={Math.min(audioBuffer.duration, Number((trimStart + 0.5).toFixed(1)))}
                    max={Number(audioBuffer.duration.toFixed(1))}
                    step={0.5}
                    value={trimEnd}
                    disabled={isBusy}
                    onChange={(e) => setTrimEnd(Number(e.target.value))}
                    className="h-6 w-full accent-accent"
                  />
                </label>
              </div>

              {isLongClip ? (
                <p className="rounded border border-amber-500/40 bg-amber-950/40 px-3 py-2 text-xs text-amber-200">
                  This selection is over 2 minutes. Trimming to a 15–120 second section runs faster and uses less browser memory.
                </p>
              ) : null}
            </div>

            {/* Convert Action & Real Progress */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleConvert()}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isBusy ? "Converting Locally..." : "Convert to MIDI — Free"}
              </button>

              {isBusy && progressPct !== null ? (
                <div className="flex flex-1 items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#2E2B28]">
                    <div
                      className="h-full bg-accent transition-all duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-studio-muted">
                    {progressPct}%
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* State 3: Result View (Piano Roll + MIDI Player + Download) */}
        {result ? (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="break-all rounded-md border border-studio-border bg-[#24211E] px-2.5 py-1 text-studio-text">
                {result.fileName}
              </span>
              <span className="text-studio-muted">
                {result.notes.length} notes · {formatTime(result.durationSec)} · Standard MIDI (.mid)
              </span>
            </div>

            <PianoRoll
              notes={result.notes}
              durationSec={result.durationSec}
              currentTimeSec={midiPlayhead}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleTogglePlayMidi()}
                  aria-label={isPlayingMidi ? "Stop MIDI preview" : "Play MIDI preview"}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3F3B36] bg-[#24211E] text-studio-text transition-colors hover:border-accent hover:text-accent"
                >
                  {isPlayingMidi ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="1" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </button>

                <span className="font-mono text-xs text-studio-muted">
                  {formatTime(midiPlayhead)} / {formatTime(result.durationSec)} · Synth Piano
                </span>

                <label className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
                  <span>Vol</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setVolume(v);
                      playerRef.current?.setVolume(v);
                    }}
                    className="w-20 accent-accent"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={handleDownloadMidi}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download .mid
              </button>
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              Transcribed locally in your browser with open-source AI · Results may contain pitch or timing inaccuracies on complex mixes · Make sure you have the right to use the source audio.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
