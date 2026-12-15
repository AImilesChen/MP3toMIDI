"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { useLocale } from "@/i18n/LocaleContext";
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

const PHASE_LABELS: Record<ConversionPhase, { en: string; zh: string }> = {
  idle: { en: "Ready", zh: "就绪" },
  processing_audio: { en: "Decoding audio...", zh: "正在解码音频..." },
  loading_model: { en: "Loading model...", zh: "正在加载本地模型..." },
  converting_notes: { en: "Detecting notes...", zh: "正在识别音符..." },
  generating_midi: { en: "Building .mid...", zh: "正在生成 .mid..." },
  completed: { en: "Done", zh: "转换完成" },
  failed: { en: "Stopped", zh: "已中止" },
};

const QUALITY_ZH: Record<TranscriptionQuality, string> = {
  clean: "简洁",
  balanced: "均衡",
  detailed: "精细",
};

export function Workbench({
  pageId,
  acceptAttr = ".mp3,.wav,.m4a,.ogg,.flac,.webm,audio/*",
  ctaLabel,
}: WorkbenchProps) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const resolvedCtaLabel = ctaLabel ?? (isZh ? "选择音频文件" : "Choose Audio File");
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
      setPhase("idle");
      setProgressPct(null);

      trackEvent("upload_started", { page: pageId });

      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isSupportedType =
        SUPPORTED_EXTS.has(ext) || file.type.startsWith("audio/");

      if (!isSupportedType) {
        setErrorMsg("Unsupported file format. Please choose MP3, WAV, M4A, FLAC, or OGG.");
        return;
      }

      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setErrorMsg(`File exceeds ${MAX_FILE_SIZE_MB} MB browser limit.`);
        return;
      }

      try {
        const decoded = await decodeAudioFile(file);
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const nextUrl = URL.createObjectURL(file);

        setSelectedFile(file);
        setAudioUrl(nextUrl);
        setAudioBuffer(decoded);
        setWaveform(extractWaveformPeaks(decoded, 76));
        setTrimStart(0);
        setTrimEnd(Number(decoded.duration.toFixed(1)));
        setInputMode("upload");

        trackEvent("upload_success", { page: pageId, format: ext || "audio" });
      } catch (err) {
        const code = err instanceof Error ? err.message : "";
        setErrorMsg(
          code === "EMPTY_FILE"
            ? "This file appears to be empty."
            : "Unable to decode this audio file in your browser."
        );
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
        const recordedFile = new File([blob], `mic-${timestamp}.webm`, {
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
      setErrorMsg("Microphone access denied. Allow mic permission to record locally.");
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
      setErrorMsg(
        msg === "NO_NOTES_DETECTED"
          ? "No clear notes detected. Try Detailed quality or trim to a cleaner phrase."
          : "Conversion stopped. Try trimming to a shorter clip and retry."
      );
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

  const handleClearAudio = () => {
    if (isRecording) handleStopRecording();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setSelectedFile(null);
    setAudioUrl(null);
    setAudioBuffer(null);
    setWaveform([]);
    setTrimStart(0);
    setTrimEnd(0);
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

  return (
    <div
      id="workbench"
      aria-label="MP3 to MIDI Converter Workbench"
      className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12"
    >
      {/* ================= LEFT PANEL: INPUT, TRIM, QUALITY & CONVERT ================= */}
      <div className="flex flex-col justify-between gap-5 rounded-[20px] border border-studio-border bg-studio p-6 text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)] lg:col-span-5 lg:min-h-[580px]">
        <div className="space-y-4">
          {/* Big Prominent 2-Button Input Switcher (Always Visible) */}
          <div
            role="tablist"
            aria-label="Audio input mode"
            className="grid grid-cols-2 gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === "upload"}
              onClick={() => {
                if (isRecording) handleStopRecording();
                setInputMode("upload");
              }}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border font-display text-sm font-semibold transition-colors ${
                inputMode === "upload"
                  ? "border-accent bg-accent/15 text-white"
                  : "border-studio-border bg-[#1A1816] text-studio-muted hover:border-[#44403C] hover:text-studio-text"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              {isZh ? "上传音频" : "Upload Audio"}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={inputMode === "record"}
              onClick={() => setInputMode("record")}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border font-display text-sm font-semibold transition-colors ${
                inputMode === "record"
                  ? "border-accent bg-accent/15 text-white"
                  : "border-studio-border bg-[#1A1816] text-studio-muted hover:border-[#44403C] hover:text-studio-text"
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
              </svg>
              {isZh ? "麦克风录制" : "Record Mic"}
            </button>
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-xs text-red-200"
            >
              {errorMsg}
            </div>
          ) : null}

          {/* Middle Stage: Dropzone / Mic Recorder / Active Waveform Trimmer */}
          {inputMode === "record" && (!selectedFile || isRecording) ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-studio-border bg-[#1A1816] px-5 py-8 text-center">
              <div
                aria-hidden="true"
                className={`mb-3 grid h-12 w-12 place-items-center rounded-full border ${
                  isRecording
                    ? "animate-pulse border-red-500/60 bg-red-950/60 text-red-400"
                    : "border-[#36322E] bg-[#262320] text-accent"
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                </svg>
              </div>
              <p className="mb-4 font-display text-base font-semibold text-studio-text">
                {isRecording
                  ? isZh
                    ? `正在录音 ${formatTime(recordSec)}`
                    : `Recording ${formatTime(recordSec)}`
                  : isZh
                    ? "直接录制人声哼唱或乐器演奏"
                    : "Record vocals or instrument"}
              </p>
              {isRecording ? (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-red-600 px-5 font-display text-sm font-semibold text-white hover:bg-red-700"
                >
                  {isZh ? "停止录音" : "Stop Recording"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleStartRecording()}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 font-display text-sm font-semibold text-white hover:bg-accent-hover"
                >
                  {isZh ? "开始麦克风录音" : "Start Mic Recording"}
                </button>
              )}
            </div>
          ) : selectedFile && audioBuffer ? (
            <div className="space-y-2.5">
              <WaveformTrimmer
                fileName={selectedFile.name}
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
                onRemove={handleClearAudio}
              />
              {isLongClip ? (
                <p className="rounded-lg border border-amber-500/40 bg-amber-950/40 px-3 py-2 text-xs text-amber-200">
                  Selection is over 2 min — drag trim handles for faster conversion.
                </p>
              ) : null}
            </div>
          ) : (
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
              className={`flex min-h-[260px] flex-col items-center justify-center rounded-xl border-[1.5px] border-dashed px-5 py-8 text-center transition-colors ${
                dragActive
                  ? "border-accent bg-[#241E1B]"
                  : "border-[#44403C] bg-[#1A1816] hover:border-accent/80"
              }`}
            >
              <p className="mb-3 font-display text-base font-semibold text-studio-text">
                {isZh ? "拖拽音频到这里，或点击浏览选择" : "Drop audio here or browse"}
              </p>
              <div className="mb-4 flex flex-wrap items-center justify-center gap-1.5">
                {FORMAT_BADGES.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded border border-[#36322E] bg-[#24211E] px-2 py-0.5 font-mono text-[11px] font-semibold text-studio-muted"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
              <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-[#44403C] bg-[#24211E] px-5 font-display text-sm font-semibold text-studio-text transition-colors hover:border-accent hover:text-white">
                {resolvedCtaLabel}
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
            </div>
          )}

          {/* Compact 1-Row Quality Preset */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-studio-border bg-[#1A1816] px-3.5 py-2.5">
            <span className="font-mono text-xs font-medium text-studio-muted">
              {isZh ? "识别精度" : "Quality"}
            </span>
            <div className="inline-flex rounded-lg border border-studio-border bg-[#141312] p-0.5">
              {(["clean", "balanced", "detailed"] as TranscriptionQuality[]).map(
                (presetKey) => (
                  <button
                    key={presetKey}
                    type="button"
                    disabled={isBusy}
                    onClick={() => setQuality(presetKey)}
                    className={`min-h-8 rounded-md px-2.5 font-mono text-xs font-medium transition-colors ${
                      quality === presetKey
                        ? "bg-accent text-white"
                        : "text-studio-muted hover:text-studio-text"
                    }`}
                  >
                    {isZh ? QUALITY_ZH[presetKey] : QUALITY_PRESETS[presetKey].label}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Primary Convert CTA */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            disabled={!selectedFile || isBusy}
            onClick={() => void handleConvert()}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isBusy
              ? `${PHASE_LABELS[phase][locale]}${progressPct !== null ? ` ${progressPct}%` : ""}`
              : isZh
                ? "开始转换为 MIDI"
                : "Convert to MIDI"}
          </button>

          {isBusy && progressPct !== null ? (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2E2B28]">
              <div
                className="h-full bg-accent transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          ) : (
            <p className="text-center font-mono text-[11px] text-studio-muted">
              {isZh
                ? "100% 浏览器本地处理 · 零服务器上传"
                : "100% local in browser · Zero server uploads"}
            </p>
          )}
        </div>
      </div>

      {/* ================= RIGHT PANEL: PIANO ROLL PREVIEW & RECENT HISTORY ================= */}
      <div className="flex flex-col justify-between gap-5 rounded-[20px] border border-studio-border bg-studio p-6 text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)] lg:col-span-7 lg:min-h-[580px]">
        <div className="flex items-center justify-between gap-2 border-b border-studio-border pb-3">
          <span className="font-display text-sm font-semibold text-studio-text">
            {result
              ? result.fileName
              : isZh
                ? "MIDI 预览与最近转换记录"
                : "MIDI Preview & Recent History"}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-studio-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            {result
              ? isZh
                ? `${result.notes.length} 个音符 · ${formatTime(result.durationSec)}`
                : `${result.notes.length} notes · ${formatTime(result.durationSec)}`
              : isZh
                ? "本地引擎已就绪"
                : "Local Engine Ready"}
          </span>
        </div>

        {result ? (
          <div className="space-y-4">
            <PianoRoll
              notes={result.notes}
              durationSec={result.durationSec}
              currentTimeSec={midiPlayhead}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleTogglePlayMidi()}
                  aria-label={isPlayingMidi ? "Stop MIDI preview" : "Play MIDI preview"}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2A2724] text-studio-text transition-colors hover:bg-accent hover:text-white"
                >
                  {isPlayingMidi ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="1" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-0.5">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </button>

                <span className="font-mono text-xs text-studio-muted">
                  {formatTime(midiPlayhead)} / {formatTime(result.durationSec)}
                </span>

                <input
                  type="range"
                  aria-label="MIDI playback volume"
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
              </div>

              <button
                type="button"
                onClick={() => handleDownloadMidi(result)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {isZh ? "下载 .mid" : "Download .mid"}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
            <div
              aria-hidden="true"
              className="mb-3 grid h-12 w-12 place-items-center rounded-xl border border-studio-border bg-[#1A1816] text-studio-muted"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="3" y1="15" x2="21" y2="15" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </div>
            <p className="mb-1 font-display text-base font-semibold text-studio-text">
              {isZh ? "暂无转换记录" : "No conversions yet"}
            </p>
            <p className="mb-5 max-w-[34ch] text-xs text-studio-muted">
              {isZh
                ? "转换完成后，钢琴卷帘预览、在线试听与历史记录会显示在这里。"
                : "Your Piano Roll preview, MIDI player, and recent conversions appear right here."}
            </p>
            <button
              type="button"
              onClick={() => void handleLoadSample()}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#3F3B36] bg-[#1A1816] px-4 font-display text-xs font-semibold text-studio-text transition-colors hover:border-accent hover:text-white"
            >
              {isZh ? "加载示例钢琴 MIDI" : "Try Sample Piano MIDI"}
            </button>
          </div>
        )}

        {/* Compact Recent Conversions Footer Inside Right Panel */}
        <div className="space-y-2 border-t border-studio-border pt-3">
          {history.length > 0 ? (
            <>
              <div className="flex items-center justify-between font-mono text-[11px] text-studio-muted">
                <span>{isZh ? `最近记录 (${history.length})` : `RECENT (${history.length})`}</span>
                <span>{isZh ? "仅保存在当前标签页" : "Tab session only"}</span>
              </div>
              <div className="max-h-28 space-y-1 overflow-y-auto">
                {history.map((item, idx) => {
                  const isCurrent = result === item;
                  return (
                    <div
                      key={`${item.fileName}-${idx}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                        isCurrent ? "bg-[#241B17]" : "hover:bg-[#1A1816]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          stopMidiPlayback();
                          setResult(item);
                        }}
                        className={`min-w-0 truncate text-left font-mono ${
                          isCurrent ? "font-semibold text-accent" : "text-studio-text"
                        }`}
                      >
                        {item.fileName}{" "}
                        <span className="text-studio-muted">
                          · {item.notes.length} notes
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadMidi(item)}
                        className="shrink-0 font-mono text-[11px] text-studio-muted hover:text-accent"
                      >
                        .mid ↓
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          ) : null}

          <p className="text-[11px] leading-relaxed text-studio-muted">
            {isZh
              ? "开源浏览器本地 AI · 复杂多轨混音识别精度会有波动 · 请确保你对源音频拥有合法使用权。"
              : "Open-source browser AI · Accuracy varies on complex mixes · Ensure you have rights to the source audio."}
          </p>
        </div>
      </div>
    </div>
  );
}
