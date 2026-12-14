"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  createSamplePianoResult,
  decodeAudioFile,
  extractWaveformPeaks,
  formatTime,
  QUALITY_PRESETS,
  transcribeAudioSegment,
  type ConversionPhase,
  type ConversionResult,
  type TranscriptionQuality,
} from "@/lib/audio-to-midi";
import { createMidiPlaybackController, type MidiPlaybackController } from "@/lib/midi-player";
import { trackEvent } from "@/lib/analytics";
import { PianoRoll } from "./PianoRoll";
import { WaveformTrimmer } from "./WaveformTrimmer";

interface WorkbenchProps {
  pageId: "home" | "wav-to-midi" | "audio-to-midi";
  acceptAttr?: string;
  formatLabel?: string;
  ctaLabel?: string;
}

const MAX_FILE_SIZE_MB = 50;
const RECOMMENDED_MAX_SEC = 120;
const SUPPORTED_EXTS = new Set(["mp3", "wav", "m4a", "ogg", "flac", "webm", "aac"]);
const FORMAT_BADGES = ["MP3", "WAV", "M4A", "FLAC", "OGG"];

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
  acceptAttr = ".mp3,.wav,.m4a,.ogg,.flac,.webm,audio/*",
  formatLabel = "Best on 15s–120s solo piano, guitar, or vocal clips",
  ctaLabel = "Select Audio File to Convert",
}: WorkbenchProps) {
  const [inputMode, setInputMode] = useState<"upload" | "record">("upload");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [waveform, setWaveform] = useState<number[]>([]);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);
  const [quality, setQuality] = useState<TranscriptionQuality>("balanced");

  // Mic recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSec, setRecordSec] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [phase, setPhase] = useState<ConversionPhase>("idle");
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [history, setHistory] = useState<ConversionResult[]>([]);

  const [isPlayingMidi, setIsPlayingMidi] = useState(false);
  const [midiPlayhead, setMidiPlayhead] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const playerRef = useRef<MidiPlaybackController | null>(null);

  useEffect(() => {
    playerRef.current = createMidiPlaybackController();
    return () => {
      playerRef.current?.dispose();
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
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
        SUPPORTED_EXTS.has(ext) || file.type.startsWith("audio/");

      if (!isSupportedType) {
        setErrorMsg(
          "Unsupported file format. Please choose an MP3, WAV, M4A, FLAC, or OGG audio file."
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
        setWaveform(extractWaveformPeaks(decoded, 84));
        setTrimStart(0);
        setTrimEnd(Number(decoded.duration.toFixed(1)));

        trackEvent("upload_success", { page: pageId, format: ext || "audio" });
      } catch (err) {
        const code = err instanceof Error ? err.message : "";
        if (code === "EMPTY_FILE") {
          setErrorMsg("This file appears to be empty. Please choose a valid audio file.");
        } else {
          setErrorMsg(
            "Unable to decode this audio file in your browser. Please verify it is an undamaged MP3, WAV, M4A, FLAC, or OGG file."
          );
        }
      }
    },
    [audioUrl, pageId, stopMidiPlayback]
  );

  const handleStartRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMsg("Microphone recording is not supported in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      recordChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordChunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recordTimerRef.current) {
          clearInterval(recordTimerRef.current);
          recordTimerRef.current = null;
        }
        setIsRecording(false);
        const blob = new Blob(recordChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        const timestamp = new Date().toISOString().slice(11, 19).replace(/:/g, "-");
        const recordedFile = new File([blob], `mic-recording-${timestamp}.webm`, {
          type: blob.type,
        });
        await handleFile(recordedFile);
      };

      recorder.start();
      setRecordSec(0);
      setIsRecording(true);
      recordTimerRef.current = setInterval(() => {
        setRecordSec((s) => s + 1);
      }, 1000);
    } catch {
      setErrorMsg(
        "Microphone access was denied. Allow mic permission in your browser to record locally."
      );
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
  };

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
        setProgressPct,
        quality
      );
      setResult(output);
      setHistory((prev) => [output, ...prev].slice(0, 5));
      trackEvent("conversion_success", { page: pageId });
      trackEvent("piano_roll_view", { page: pageId });
    } catch (err) {
      setPhase("failed");
      setProgressPct(null);
      trackEvent("conversion_failed", { page: pageId });

      const msg = err instanceof Error ? err.message : "";
      if (msg === "NO_NOTES_DETECTED") {
        setErrorMsg(
          "No clear musical notes were detected in this clip. Try switching Sensitivity to Detailed or trimming to a cleaner solo phrase."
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
    const withTime: ConversionResult = {
      ...sample,
      quality: "balanced",
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setResult(withTime);
    setHistory((prev) => [withTime, ...prev].slice(0, 5));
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

  const handleDownloadMidi = (target: ConversionResult | null = result) => {
    if (!target) return;
    const copy = new Uint8Array(target.midiBytes.byteLength);
    copy.set(target.midiBytes);
    const blob = new Blob([copy], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = target.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: pageId });
  };

  const handleResetAll = () => {
    stopMidiPlayback();
    if (isRecording) handleStopRecording();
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
      className="w-full overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      {/* Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full ${
              phase === "failed"
                ? "bg-red-500"
                : isRecording
                ? "animate-pulse bg-red-500"
                : isBusy
                ? "animate-pulse bg-amber-400"
                : "bg-emerald-500"
            }`}
          />
          <span className="break-words">
            {isRecording
              ? `RECORDING MICROPHONE LOCALLY · ${formatTime(recordSec)}`
              : PHASE_LABELS[phase]}
            {phase === "converting_notes" && progressPct !== null
              ? ` ${progressPct}%`
              : ""}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!selectedFile && !result ? (
            <div
              role="tablist"
              aria-label="Audio input source"
              className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={inputMode === "upload"}
                onClick={() => setInputMode("upload")}
                className={`min-h-8 rounded-md px-3 font-mono text-xs font-medium transition-colors ${
                  inputMode === "upload"
                    ? "bg-studio-panel text-studio-text"
                    : "text-studio-muted hover:text-studio-text"
                }`}
              >
                Upload Audio
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inputMode === "record"}
                onClick={() => setInputMode("record")}
                className={`min-h-8 rounded-md px-3 font-mono text-xs font-medium transition-colors ${
                  inputMode === "record"
                    ? "bg-studio-panel text-studio-text"
                    : "text-studio-muted hover:text-studio-text"
                }`}
              >
                Record Mic
              </button>
            </div>
          ) : null}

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
      </div>

      {/* Main Workbench Body */}
      <div className="space-y-5 p-5 sm:p-7">
        {errorMsg ? (
          <div
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
          >
            {errorMsg}
          </div>
        ) : null}

        {/* State 1A: Upload Dropzone */}
        {!selectedFile && !result && inputMode === "upload" ? (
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
              className={`rounded-[14px] border-[1.5px] border-dashed px-6 py-12 text-center transition-colors ${
                dragActive
                  ? "border-accent bg-[#241E1B]"
                  : "border-[#44403C] bg-[#1A1816] hover:border-accent/80"
              }`}
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl border border-[#36322E] bg-[#262320] text-accent"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <p className="mb-2 font-display text-xl font-semibold text-studio-text">
                Drop your audio file here, or click to choose a file
              </p>

              {/* Supported Formats Badges */}
              <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
                {FORMAT_BADGES.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded border border-[#36322E] bg-[#24211E] px-2 py-0.5 font-mono text-[11px] font-semibold text-studio-text"
                  >
                    {fmt}
                  </span>
                ))}
              </div>

              <p className="mb-7 font-mono text-xs text-studio-muted">{formatLabel}</p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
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
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg border border-[#3F3B36] bg-transparent px-5 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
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

        {/* State 1B: Record Audio via Microphone */}
        {!selectedFile && !result && inputMode === "record" ? (
          <div className="rounded-[14px] border border-studio-border bg-[#1A1816] px-6 py-12 text-center">
            <div
              aria-hidden="true"
              className={`mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full border ${
                isRecording
                  ? "animate-pulse border-red-500/60 bg-red-950/60 text-red-400"
                  : "border-[#36322E] bg-[#262320] text-accent"
              }`}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
              </svg>
            </div>
            <p className="mb-1.5 font-display text-xl font-semibold text-studio-text">
              {isRecording
                ? `Recording... ${formatTime(recordSec)}`
                : "Hum a melody or play an instrument into your mic"}
            </p>
            <p className="mb-6 font-mono text-xs text-studio-muted">
              Captured 100% locally in your browser · Trim before converting to MIDI
            </p>

            {isRecording ? (
              <button
                type="button"
                onClick={handleStopRecording}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-red-600 px-7 font-display text-base font-semibold text-white transition-colors hover:bg-red-700"
              >
                Stop &amp; Load Recording
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleStartRecording()}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Start Mic Recording
              </button>
            )}
          </div>
        ) : null}

        {/* State 2: File Loaded -> Interactive Waveform Trimmer + Quality Preset + Convert */}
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

            <WaveformTrimmer
              waveform={waveform}
              durationSec={audioBuffer.duration}
              trimStart={trimStart}
              trimEnd={trimEnd}
              audioUrl={audioUrl}
              disabled={isBusy}
              onChange={(nextStart, nextEnd) => {
                setTrimStart(nextStart);
                setTrimEnd(nextEnd);
              }}
            />

            {isLongClip ? (
              <p className="rounded border border-amber-500/40 bg-amber-950/40 px-3 py-2 text-xs text-amber-200">
                This selection is over 2 minutes. Drag the orange trim handles to select a 15–120 second section for faster, cleaner results.
              </p>
            ) : null}

            {/* 3-Tier Transcription Sensitivity Selector */}
            <div className="flex flex-col gap-2 rounded-lg border border-studio-border bg-[#141312] p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-studio-muted">
                  Note Detection Sensitivity
                </span>
                <span className="text-xs text-studio-muted">
                  {QUALITY_PRESETS[quality].hint}
                </span>
              </div>
              <div className="inline-flex rounded-lg border border-studio-border bg-[#1E1C1A] p-0.5">
                {(["clean", "balanced", "detailed"] as TranscriptionQuality[]).map(
                  (presetKey) => (
                    <button
                      key={presetKey}
                      type="button"
                      disabled={isBusy}
                      onClick={() => setQuality(presetKey)}
                      className={`min-h-9 rounded-md px-3 font-mono text-xs font-medium transition-colors ${
                        quality === presetKey
                          ? "bg-accent text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {QUALITY_PRESETS[presetKey].label}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Convert Action & Real Progress */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleConvert()}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isBusy ? "Converting Locally..." : "Convert Selected Clip to MIDI"}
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
                onClick={() => handleDownloadMidi(result)}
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

        {/* Recent Conversions (Session-only in browser RAM) */}
        {history.length > 0 ? (
          <div className="space-y-2.5 rounded-[14px] border border-studio-border bg-[#181614] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="uppercase tracking-wider text-studio-text">
                Recent Conversions ({history.length})
              </span>
              <span className="text-[11px] text-studio-muted">
                Stored in this browser tab only · Clears when closed
              </span>
            </div>

            <div className="divide-y divide-studio-border">
              {history.map((item, idx) => {
                const isCurrent = result === item;
                return (
                  <div
                    key={`${item.fileName}-${idx}`}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        stopMidiPlayback();
                        setResult(item);
                      }}
                      className={`text-left font-mono transition-colors ${
                        isCurrent
                          ? "font-semibold text-accent"
                          : "text-studio-text hover:text-accent"
                      }`}
                    >
                      {item.fileName}{" "}
                      <span className="text-studio-muted">
                        · {item.notes.length} notes · {formatTime(item.durationSec)}
                        {item.createdAt ? ` · ${item.createdAt}` : ""}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadMidi(item)}
                      className="rounded border border-studio-border px-2.5 py-1 font-mono text-[11px] text-studio-text hover:border-accent hover:text-accent"
                    >
                      Download .mid
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
