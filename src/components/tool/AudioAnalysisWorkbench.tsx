"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { decodeAudioFile, formatTime } from "@/lib/audio-to-midi";
import {
  createSampleAnalysisAudio,
  detectBpm,
  detectChords,
  detectKey,
  getCompatibleCamelotKeys,
  getScaleNotes,
  getTempoMarking,
  PITCH_CLASS_NAMES,
  transposeKeyLabel,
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
    statusReady: "LOCAL BPM & KEY ENGINE · READY",
    dropTitle: "Drop an MP3 or WAV file to get a full Tempo & Key track report",
    ctaLabel: "Select Audio to Find BPM",
    sampleLabel: "Load 100 BPM Sample",
    notice:
      "Estimated locally in your browser · Tracks with free tempo (rubato), tempo changes, or weak percussion may return approximate or half/double-time values.",
  },
  key: {
    statusReady: "LOCAL KEY & BPM ENGINE · READY",
    dropTitle: "Drop an MP3 or WAV file to get a full Key, Camelot & Tempo report",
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

  // Interactive Track Analysis sliders
  const [speedMultiplier, setSpeedMultiplier] = useState(1.0);
  const [semitoneShift, setSemitoneShift] = useState(0);
  const [copied, setCopied] = useState(false);

  // BPM Finder exclusive: Metronome & Tap Tempo
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [metronomeBeat, setMetronomeBeat] = useState(0);
  const [tapTimestamps, setTapTimestamps] = useState<number[]>([]);
  const [tapBpm, setTapBpm] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const metroTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const metroCtxRef = useRef<AudioContext | null>(null);

  const stopMetronome = useCallback(() => {
    setMetronomeOn(false);
    setMetronomeBeat(0);
    if (metroTimerRef.current) {
      clearInterval(metroTimerRef.current);
      metroTimerRef.current = null;
    }
    if (metroCtxRef.current) {
      void metroCtxRef.current.close().catch(() => undefined);
      metroCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
      stopMetronome();
    };
  }, [audioUrl, stopMetronome]);

  // Sync speed slider with native audio player playbackRate
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.playbackRate = speedMultiplier;
    }
  }, [speedMultiplier, audioUrl]);

  const runAnalysis = useCallback(
    (buffer: AudioBuffer) => {
      setAnalyzing(true);
      setErrorMsg(null);
      setActiveChordIdx(null);
      setSpeedMultiplier(1.0);
      setSemitoneShift(0);
      setCopied(false);

      setTimeout(() => {
        try {
          if (mode === "bpm" || mode === "key") {
            setBpmResult(detectBpm(buffer));
            setKeyResult(detectKey(buffer));
            trackEvent(mode === "bpm" ? "bpm_analysis" : "key_analysis", {
              page: mode === "bpm" ? "bpm-finder" : "key-finder",
            });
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
    stopMetronome();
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
    setSpeedMultiplier(1.0);
    setSemitoneShift(0);
    setCopied(false);
    setTapTimestamps([]);
    setTapBpm(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleToggleMetronome = (targetBpm: number) => {
    if (metronomeOn) {
      stopMetronome();
      return;
    }
    const safeBpm = Math.max(40, Math.min(240, targetBpm || 100));
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    metroCtxRef.current = ctx;

    let beat = 0;
    const playClick = (accent: boolean) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = accent ? 1180 : 820;
      gain.gain.setValueAtTime(accent ? 0.35 : 0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    };

    playClick(true);
    setMetronomeBeat(1);
    setMetronomeOn(true);

    metroTimerRef.current = setInterval(() => {
      beat = (beat + 1) % 4;
      playClick(beat === 0);
      setMetronomeBeat(beat + 1);
    }, Math.round((60 / safeBpm) * 1000));
  };

  const handleTapTempo = () => {
    const now = performance.now();
    setTapTimestamps((prev) => {
      const recent =
        prev.length > 0 && now - prev[prev.length - 1] > 2500
          ? [now]
          : [...prev.slice(-7), now];
      if (recent.length >= 2) {
        let sumDiff = 0;
        for (let i = 1; i < recent.length; i++) {
          sumDiff += recent[i] - recent[i - 1];
        }
        const avgMs = sumDiff / (recent.length - 1);
        if (avgMs > 0) {
          setTapBpm(Math.round(60000 / avgMs));
        }
      }
      return recent;
    });
  };

  const handleCopyReport = async () => {
    if (!bpmResult || !keyResult) return;
    const adjustedBpm = Number((bpmResult.preciseBpm * speedMultiplier).toFixed(1));
    const shifted = transposeKeyLabel(
      keyResult.primary.rootIndex,
      keyResult.primary.scale,
      semitoneShift
    );
    const summary = [
      `Track Analysis — ${fileName || "Audio"}`,
      `Key: ${shifted.label} (Camelot ${shifted.camelotCode})`,
      `Relative Key: ${keyResult.primary.relativeLabel}`,
      `Second Most Likely: ${keyResult.candidates[1]?.label ?? "—"}`,
      `Tempo: ${Math.round(adjustedBpm)} BPM (${getTempoMarking(adjustedBpm)})`,
      `Precise Tempo: ${adjustedBpm} BPM`,
      `Half-Time / Double-Time: ${Math.round(adjustedBpm / 2)} / ${Math.round(adjustedBpm * 2)} BPM`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const hasResult = Boolean(bpmResult || keyResult || chordResult);

  // Derived live values for Track Analysis cards
  const livePreciseBpm = bpmResult
    ? Number((bpmResult.preciseBpm * speedMultiplier).toFixed(1))
    : 0;
  const liveRoundedBpm = Math.round(livePreciseBpm);
  const liveTempoMarking = getTempoMarking(liveRoundedBpm);
  const liveKey = keyResult
    ? transposeKeyLabel(
        keyResult.primary.rootIndex,
        keyResult.primary.scale,
        semitoneShift
      )
    : null;

  const tempoCard =
    bpmResult ? (
      <div className="flex flex-col justify-between rounded-[14px] border border-studio-border bg-[#141312] p-5">
        <div className="text-center">
          <span className="block font-mono text-xs uppercase tracking-widest text-studio-muted">
            TEMPO
          </span>
          <div className="mt-2 font-display text-4xl font-bold text-studio-text sm:text-5xl">
            {liveRoundedBpm}{" "}
            <span className="text-xl font-semibold text-accent">BPM</span>
          </div>
          <span className="mt-1 inline-block font-mono text-xs text-studio-muted">
            {liveTempoMarking}
          </span>
        </div>

        <div className="mt-5 border-t border-studio-border pt-4">
          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
            <span className="text-studio-muted">Speed</span>
            <span className="font-semibold text-accent">
              ×{speedMultiplier.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            aria-label="Adjust playback speed multiplier"
            min={0.5}
            max={1.5}
            step={0.05}
            value={speedMultiplier}
            onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
            className="h-6 w-full accent-accent"
          />
        </div>
      </div>
    ) : null;

  const keyCard =
    keyResult && liveKey ? (
      <div className="flex flex-col justify-between rounded-[14px] border border-studio-border bg-[#141312] p-5">
        <div className="text-center">
          <span className="block font-mono text-xs uppercase tracking-widest text-studio-muted">
            KEY
          </span>
          <div className="mt-2 font-display text-4xl font-bold text-studio-text sm:text-5xl">
            {liveKey.label}
          </div>
          <span className="mt-1 inline-block font-mono text-xs text-accent">
            Camelot {liveKey.camelotCode}
          </span>
        </div>

        <div className="mt-5 border-t border-studio-border pt-4">
          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
            <span className="text-studio-muted">Semitones</span>
            <span className="font-semibold text-accent">
              {semitoneShift > 0 ? `+${semitoneShift}` : semitoneShift}
            </span>
          </div>
          <input
            type="range"
            aria-label="Transpose key in semitones"
            min={-6}
            max={6}
            step={1}
            value={semitoneShift}
            onChange={(e) => setSemitoneShift(Number(e.target.value))}
            className="h-6 w-full accent-accent"
          />
        </div>
      </div>
    ) : null;

  return (
    <div
      id="workbench"
      className="w-full overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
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
              className={`flex min-h-[340px] flex-col items-center justify-center rounded-[14px] border-[1.5px] border-dashed px-6 py-14 text-center transition-colors sm:min-h-[380px] ${
                dragActive
                  ? "border-accent bg-[#241E1B]"
                  : "border-[#44403C] bg-[#1A1816] hover:border-accent/80"
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#322F2B] bg-[#221F1C] text-accent">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12h3l2-6 4 12 3-8 2 4 2-2h4" />
                </svg>
              </div>
              <p className="mb-2 font-display text-xl font-bold text-studio-text sm:text-2xl">
                {cfg.dropTitle}
              </p>
              <p className="mb-5 font-mono text-xs text-studio-muted">
                Runs 100% locally in your browser · Instant DSP analysis · Zero uploads
              </p>
              <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-[#D6D3D1]">
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MP3</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.WAV (PCM)</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">Browser DSP</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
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
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-6 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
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

        {/* Upgraded Unified Track Analysis Report (for BPM Finder & Key Finder) */}
        {(mode === "bpm" || mode === "key") && bpmResult && keyResult && liveKey ? (
          <div className="space-y-5 rounded-[14px] border border-studio-border bg-[#1A1816] p-5 sm:p-6">
            {/* Report Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-studio-text">
                  Track Analysis
                </h2>
                <p className="font-mono text-xs text-studio-muted">{fileName}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ConfidenceBadge
                  level={mode === "bpm" ? bpmResult.confidence : keyResult.confidence}
                />
                <button
                  type="button"
                  onClick={() => void handleCopyReport()}
                  className="min-h-8 rounded-md border border-studio-border bg-[#141312] px-3 font-mono text-xs text-studio-text transition-colors hover:border-accent"
                >
                  {copied ? "Copied!" : "Copy Report"}
                </button>
              </div>
            </div>

            {/* Dual Hero Cards: TEMPO + KEY (ordered by active page) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {mode === "bpm" ? (
                <>
                  {tempoCard}
                  {keyCard}
                </>
              ) : (
                <>
                  {keyCard}
                  {tempoCard}
                </>
              )}
            </div>

            {/* Detailed Spec Table */}
            <div className="divide-y divide-studio-border rounded-[12px] border border-studio-border bg-[#141312] px-4 text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-studio-muted">Relative key</span>
                <span className="font-display font-semibold text-studio-text">
                  {keyResult.primary.relativeLabel}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-studio-muted">Camelot code</span>
                <span className="font-mono font-semibold text-accent">
                  {liveKey.camelotCode}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-studio-muted">Second most likely key</span>
                <span className="font-display font-semibold text-studio-text">
                  {keyResult.candidates[1]?.label ?? "—"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-studio-muted">Reference pitch</span>
                <span className="font-mono font-semibold text-studio-text">
                  440.0 Hz
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-studio-muted">Precise tempo</span>
                <span className="font-mono font-semibold text-studio-text">
                  {livePreciseBpm.toFixed(1)} BPM
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-studio-muted">Half-time / double-time</span>
                <span className="font-mono font-semibold text-studio-text">
                  {Math.round(livePreciseBpm / 2)} / {Math.round(livePreciseBpm * 2)} BPM
                </span>
              </div>
            </div>

            {/* BPM Finder Exclusive: Metronome Click + Tap Tempo */}
            {mode === "bpm" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[12px] border border-studio-border bg-[#141312] p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-studio-muted">
                      Metronome Check ({liveRoundedBpm} BPM)
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4].map((b) => (
                        <span
                          key={b}
                          className={`h-2.5 w-2.5 rounded-full transition-colors ${
                            metronomeOn && metronomeBeat === b
                              ? b === 1
                                ? "bg-accent"
                                : "bg-amber-400"
                              : "bg-[#2E2B28]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleMetronome(liveRoundedBpm)}
                    className={`min-h-11 w-full rounded-lg font-display text-sm font-semibold transition-colors ${
                      metronomeOn
                        ? "bg-accent text-white hover:bg-accent-hover"
                        : "border border-[#3F3B36] bg-[#1E1C1A] text-studio-text hover:border-accent"
                    }`}
                  >
                    {metronomeOn
                      ? "Stop Metronome Click"
                      : `Play ${liveRoundedBpm} BPM Click`}
                  </button>
                </div>

                <div className="rounded-[12px] border border-studio-border bg-[#141312] p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-studio-muted">
                      Manual Tap Tempo
                    </span>
                    <span className="font-mono text-xs font-semibold text-accent">
                      {tapBpm ? `${tapBpm} BPM` : "Tap 3+ times"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleTapTempo}
                      className="min-h-11 flex-1 rounded-lg border border-[#3F3B36] bg-[#1E1C1A] font-display text-sm font-semibold text-studio-text transition-colors hover:border-accent active:bg-accent active:text-white"
                    >
                      Tap Beat Here
                    </button>
                    {tapBpm ? (
                      <button
                        type="button"
                        onClick={() => {
                          setTapTimestamps([]);
                          setTapBpm(null);
                        }}
                        className="min-h-11 rounded-lg border border-studio-border px-3 font-mono text-xs text-studio-muted hover:text-studio-text"
                      >
                        Reset
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Key Finder Exclusive: Scale Notes + Compatible Camelot Keys + Chromagram */}
            {mode === "key" ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Scale Notes Mini Keyboard */}
                  <div className="rounded-[12px] border border-studio-border bg-[#141312] p-4">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-studio-muted">
                      Notes in {liveKey.label}
                    </span>
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {getScaleNotes(liveKey.rootIndex, keyResult.primary.scale).noteNames.map(
                        (noteName, idx) => (
                          <span
                            key={`${noteName}-${idx}`}
                            className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold ${
                              idx === 0
                                ? "bg-accent text-white"
                                : "border border-studio-border bg-[#1E1C1A] text-studio-text"
                            }`}
                          >
                            {noteName}
                          </span>
                        )
                      )}
                    </div>
                    <p className="text-xs text-studio-muted">
                      Root note highlighted in orange. Use these 7 notes for melodies, solos, or basslines.
                    </p>
                  </div>

                  {/* Harmonic Mixing Compatible Keys */}
                  <div className="rounded-[12px] border border-studio-border bg-[#141312] p-4">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-studio-muted">
                      Harmonic Mixing Compatible Keys
                    </span>
                    <div className="space-y-2">
                      {getCompatibleCamelotKeys(
                        liveKey.rootIndex,
                        keyResult.primary.scale
                      ).map((compat) => (
                        <div
                          key={compat.relation}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-studio-muted">{compat.relation}</span>
                          <span className="font-mono font-semibold text-studio-text">
                            {compat.label}{" "}
                            <span className="text-accent">({compat.camelotCode})</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 12-Pitch-Class Chromagram */}
                <div className="space-y-2">
                  <span className="block font-mono text-xs text-studio-muted">
                    12-PITCH-CLASS ENERGY PROFILE (CHROMAGRAM)
                  </span>
                  <div className="grid grid-cols-12 items-end gap-1.5 rounded-lg border border-studio-border bg-[#141312] p-3 pt-5">
                    {keyResult.chroma.map((val, i) => (
                      <div
                        key={PITCH_CLASS_NAMES[i]}
                        className="flex flex-col items-center gap-1.5"
                      >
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
              </div>
            ) : null}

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
