"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { decodeAudioFile, formatTime } from "@/lib/audio-to-midi";
import {
  createSampleAnalysisAudio,
  detectBpm,
  detectChords,
  detectKey,
  PITCH_CLASS_NAMES,
  type BpmResult,
  type ChordResult,
  type ChordSegment,
  type ConfidenceLevel,
  type KeyResult,
} from "@/lib/audio-analysis";
import { trackEvent } from "@/lib/analytics";

export type AnalysisMode = "bpm" | "key" | "chord";

interface AudioAnalysisWorkbenchProps {
  mode: AnalysisMode;
}

const MODE_CONFIG: Record<
  AnalysisMode,
  {
    statusReady: string;
    dropTitle: string;
    ctaLabel: string;
    sampleLabel: string;
    notice: string;
  }
> = {
  bpm: {
    statusReady: "LOCAL BPM ENGINE · READY",
    dropTitle: "Drop an MP3 or WAV file to estimate its tempo (BPM)",
    ctaLabel: "Select Audio to Find BPM",
    sampleLabel: "Load 100 BPM Sample",
    notice:
      "Estimated locally in your browser · Tracks with free tempo (rubato), tempo changes, or weak percussion may return approximate or half/double-time values.",
  },
  key: {
    statusReady: "LOCAL KEY ENGINE · READY",
    dropTitle: "Drop an MP3 or WAV file to estimate its musical key",
    ctaLabel: "Select Audio to Find Key",
    sampleLabel: "Load C Major Sample",
    notice:
      "Estimated locally via chromagram profile matching · Modulating songs, heavy distortion, or non-standard tuning may produce multiple plausible key candidates.",
  },
  chord: {
    statusReady: "LOCAL CHORD ENGINE · READY",
    dropTitle: "Drop an MP3 or WAV file to detect chord changes over time",
    ctaLabel: "Select Audio to Detect Chords",
    sampleLabel: "Load C–Am–F–G Sample",
    notice:
      "Estimated locally in your browser (major & minor triads) · Dense multi-instrument mixes, seventh/extended chords, or heavy reverb may produce approximate chord labels.",
  },
};

function ConfidenceBadge({ level }: { level: ConfidenceLevel }) {
  const styles: Record<ConfidenceLevel, string> = {
    high: "border-emerald-500/40 bg-emerald-950/50 text-emerald-300",
    medium: "border-amber-500/40 bg-amber-950/50 text-amber-300",
    low: "border-red-500/40 bg-red-950/50 text-red-300",
  };
  const labels: Record<ConfidenceLevel, string> = {
    high: "Estimated · Strong Signal",
    medium: "Estimated · Moderate Signal",
    low: "Estimated · Low Confidence",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs ${styles[level]}`}
    >
      {labels[level]}
    </span>
  );
}

export function AudioAnalysisWorkbench({ mode }: AudioAnalysisWorkbenchProps) {
  const cfg = MODE_CONFIG[mode];
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [bpmResult, setBpmResult] = useState<BpmResult | null>(null);
  const [keyResult, setKeyResult] = useState<KeyResult | null>(null);
  const [chordResult, setChordResult] = useState<ChordResult | null>(null);
  const [activeChordIdx, setActiveChordIdx] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    };
  }, [audioUrl]);

  const runAnalysis = useCallback(
    (buffer: AudioBuffer) => {
      setAnalyzing(true);
      setErrorMsg(null);
      setActiveChordIdx(null);

      setTimeout(() => {
        try {
          if (mode === "bpm") {
            setBpmResult(detectBpm(buffer));
            trackEvent("bpm_analysis", { page: "bpm-finder" });
          } else if (mode === "key") {
            setKeyResult(detectKey(buffer));
            trackEvent("key_analysis", { page: "key-finder" });
          } else {
            const chords = detectChords(buffer);
            if (chords.segments.length === 0) {
              setErrorMsg(
                "No clear harmonic chords were detected in this clip. Try a cleaner piano, guitar, or melodic recording."
              );
            }
            setChordResult(chords);
            trackEvent("chord_analysis", { page: "chord-detector" });
          }
        } catch {
          setErrorMsg(
            "Analysis failed in your browser. Please try a shorter MP3 or WAV clip."
          );
        } finally {
          setAnalyzing(false);
        }
      }, 30);
    },
    [mode]
  );

  const handleFile = useCallback(
    async (file: File) => {
      setErrorMsg(null);
      setBpmResult(null);
      setKeyResult(null);
      setChordResult(null);

      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const ok =
        ext === "mp3" ||
        ext === "wav" ||
        file.type === "audio/mpeg" ||
        file.type === "audio/wav" ||
        file.type === "audio/x-wav";

      if (!ok) {
        setErrorMsg(
          "Unsupported file format. Please choose a standard MP3 or WAV (PCM) file."
        );
        return;
      }

      if (file.size > 50 * 1024 * 1024) {
        setErrorMsg("File exceeds 50 MB browser limit. Please select a smaller clip.");
        return;
      }

      try {
        setAnalyzing(true);
        const decoded = await decodeAudioFile(file);
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(file));
        setFileName(file.name);
        setAudioBuffer(decoded);
        runAnalysis(decoded);
      } catch {
        setAnalyzing(false);
        setErrorMsg(
          "Unable to decode this audio file in your browser. Please verify it is an undamaged MP3 or PCM WAV file."
        );
      }
    },
    [audioUrl, runAnalysis]
  );

  const handleLoadSample = () => {
    setErrorMsg(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    const sample = createSampleAnalysisAudio();
    setFileName(sample.fileName);
    setAudioUrl(sample.wavUrl);
    setAudioBuffer(sample.buffer);
    trackEvent("example_click", { page: `${mode}-tool`, location: "workbench" });
    runAnalysis(sample.buffer);
  };

  const handlePlayChordSegment = (seg: ChordSegment, idx: number) => {
    const el = audioElRef.current;
    if (!el) return;
    if (stopTimerRef.current) clearTimeout(stopTimerRef.current);

    setActiveChordIdx(idx);
    el.currentTime = seg.startSec;
    void el.play().catch(() => undefined);

    const playDurationMs = Math.max(400, (seg.endSec - seg.startSec) * 1000);
    stopTimerRef.current = setTimeout(() => {
      el.pause();
      setActiveChordIdx(null);
    }, playDurationMs);
  };

  const handleReset = () => {
    if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setFileName(null);
    setAudioUrl(null);
    setAudioBuffer(null);
    setBpmResult(null);
    setKeyResult(null);
    setChordResult(null);
    setErrorMsg(null);
    setActiveChordIdx(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const hasResult = Boolean(bpmResult || keyResult || chordResult);

  return (
    <div
      id="workbench"
      className="mx-auto w-full max-w-[1080px] overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              analyzing ? "animate-pulse bg-amber-400" : "bg-emerald-500"
            }`}
          />
          <span>{analyzing ? "ANALYZING AUDIO LOCALLY..." : cfg.statusReady}</span>
        </div>

        {fileName && !analyzing ? (
          <div className="flex items-center gap-2">
            {audioBuffer ? (
              <button
                type="button"
                onClick={() => runAnalysis(audioBuffer)}
                className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-text transition-colors hover:border-accent"
              >
                Re-Analyze
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleReset}
              className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted transition-colors hover:border-studio-text hover:text-studio-text"
            >
              Start New File
            </button>
          </div>
        ) : null}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {errorMsg ? (
          <div
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
          >
            {errorMsg}
          </div>
        ) : null}

        {/* Empty Upload Dropzone */}
        {!fileName ? (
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
              className={`rounded-[14px] border-[1.5px] border-dashed px-6 py-10 text-center transition-colors ${
                dragActive
                  ? "border-accent bg-[#241E1B]"
                  : "border-[#44403C] bg-[#1A1816] hover:border-accent/80"
              }`}
            >
              <p className="mb-1.5 font-display text-lg font-semibold text-studio-text">
                {cfg.dropTitle}
              </p>
              <p className="mb-6 font-mono text-xs text-studio-muted">
                MP3 · WAV (PCM) · Runs 100% locally in your browser
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
                  {cfg.ctaLabel}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".mp3,.wav,audio/mpeg,audio/wav"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleFile(f);
                    }}
                  />
                </label>

                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-5 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  {cfg.sampleLabel}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-lg border border-studio-border bg-[#1B1917] px-4 py-3 text-xs text-studio-muted">
              <span>Processed locally in your browser. Your audio never leaves your device.</span>
            </div>
          </>
        ) : null}

        {/* Loaded Audio Player */}
        {fileName && audioUrl ? (
          <div className="space-y-3 rounded-[14px] border border-studio-border bg-[#1A1816] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="break-all rounded-md border border-studio-border bg-[#24211E] px-2.5 py-1 text-studio-text">
                {fileName}
              </span>
              {audioBuffer ? (
                <span className="text-studio-muted">
                  Duration {formatTime(audioBuffer.duration)}
                </span>
              ) : null}
            </div>
            <audio
              ref={audioElRef}
              controls
              src={audioUrl}
              className="h-10 w-full rounded"
            />
          </div>
        ) : null}

        {/* Mode 1: BPM Result */}
        {mode === "bpm" && bpmResult ? (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-studio-muted">
                  Estimated Tempo
                </span>
                <div className="mt-1 font-display text-5xl font-bold text-studio-text sm:text-6xl">
                  {bpmResult.bpm}{" "}
                  <span className="text-2xl font-medium text-accent">BPM</span>
                </div>
              </div>
              <ConfidenceBadge level={bpmResult.confidence} />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-studio-border bg-[#141312] p-4">
                <span className="block font-mono text-xs text-studio-muted">
                  Half-Time Reference
                </span>
                <span className="mt-1 block font-display text-2xl font-bold text-studio-text">
                  {bpmResult.halfTimeBpm} BPM
                </span>
              </div>
              <div className="rounded-lg border border-studio-border bg-[#141312] p-4">
                <span className="block font-mono text-xs text-studio-muted">
                  Double-Time Reference
                </span>
                <span className="mt-1 block font-display text-2xl font-bold text-studio-text">
                  {bpmResult.doubleTimeBpm} BPM
                </span>
              </div>
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              {cfg.notice}
            </p>
          </div>
        ) : null}

        {/* Mode 2: Key Result */}
        {mode === "key" && keyResult ? (
          <div className="space-y-5 rounded-[14px] border border-studio-border bg-[#1A1816] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-studio-muted">
                  Estimated Primary Key
                </span>
                <div className="mt-1 font-display text-4xl font-bold text-studio-text sm:text-5xl">
                  {keyResult.primary.label}
                </div>
                <p className="mt-1 font-mono text-xs text-studio-muted">
                  Relative Key: {keyResult.primary.relativeLabel}
                </p>
              </div>
              <ConfidenceBadge level={keyResult.confidence} />
            </div>

            {/* Top 3 Key Candidates */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {keyResult.candidates.map((cand, idx) => (
                <div
                  key={cand.label}
                  className={`rounded-lg border p-3.5 ${
                    idx === 0
                      ? "border-accent/60 bg-[#241B17]"
                      : "border-studio-border bg-[#141312]"
                  }`}
                >
                  <span className="font-mono text-[11px] uppercase text-studio-muted">
                    Candidate #{idx + 1}
                  </span>
                  <div className="mt-0.5 font-display text-lg font-bold text-studio-text">
                    {cand.label}
                  </div>
                  <span className="font-mono text-xs text-studio-muted">
                    Match score: {Math.max(0, Math.round(cand.score * 100))}%
                  </span>
                </div>
              ))}
            </div>

            {/* 12-Pitch-Class Chromagram */}
            <div className="space-y-2">
              <span className="block font-mono text-xs text-studio-muted">
                12-PITCH-CLASS ENERGY PROFILE (CHROMAGRAM)
              </span>
              <div className="grid grid-cols-12 items-end gap-1.5 rounded-lg border border-studio-border bg-[#141312] p-3 pt-5">
                {keyResult.chroma.map((val, i) => (
                  <div key={PITCH_CLASS_NAMES[i]} className="flex flex-col items-center gap-1.5">
                    <div className="flex h-20 w-full items-end">
                      <div
                        style={{ height: `${Math.max(8, Math.round(val * 100))}%` }}
                        className={`w-full rounded-t ${
                          val >= 0.7 ? "bg-accent" : "bg-[#57534E]"
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-studio-muted">
                      {PITCH_CLASS_NAMES[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              {cfg.notice}
            </p>
          </div>
        ) : null}

        {/* Mode 3: Chord Timeline Result */}
        {mode === "chord" && chordResult && chordResult.segments.length > 0 ? (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-studio-muted">
                  Detected Chords ({chordResult.segments.length} segments)
                </span>
                <p className="mt-1 text-sm text-studio-text">
                  Unique chords:{" "}
                  <span className="font-mono font-semibold text-accent">
                    {chordResult.uniqueChords.join(" · ")}
                  </span>
                </p>
              </div>
              <ConfidenceBadge level={chordResult.confidence} />
            </div>

            <p className="font-mono text-xs text-studio-muted">
              Click any chord block below to play that exact audio segment:
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {chordResult.segments.map((seg, idx) => {
                const isActive = activeChordIdx === idx;
                return (
                  <button
                    key={`${seg.chord}-${seg.startSec}-${idx}`}
                    type="button"
                    onClick={() => handlePlayChordSegment(seg, idx)}
                    className={`flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-colors ${
                      isActive
                        ? "border-accent bg-[#2B1D17] text-white"
                        : "border-studio-border bg-[#141312] text-studio-text hover:border-accent/70"
                    }`}
                  >
                    <span className="font-display text-xl font-bold">
                      {seg.chord}
                    </span>
                    <span className="font-mono text-[11px] text-studio-muted">
                      {formatTime(seg.startSec)} – {formatTime(seg.endSec)}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              {cfg.notice}
            </p>
          </div>
        ) : null}

        {!hasResult && analyzing ? (
          <div className="rounded-lg border border-studio-border bg-[#1A1816] px-4 py-6 text-center font-mono text-xs text-studio-muted">
            Running local browser audio analysis...
          </div>
        ) : null}
      </div>
    </div>
  );
}
