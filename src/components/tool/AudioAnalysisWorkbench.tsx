"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { decodeAudioFile, formatTime } from "@/lib/audio-to-midi";
import {
  buildChordProgressionMidi,
  createSampleAnalysisAudio,
  detectBpm,
  detectChords,
  detectKey,
  getChordTriadInfo,
  getCompatibleCamelotKeys,
  getScaleNotes,
  getTempoMarking,
  PITCH_CLASS_NAMES,
  transposeChordLabel,
  transposeKeyLabel,
  type BpmResult,
  type ChordResult,
  type ChordSegment,
  type ConfidenceLevel,
  type KeyResult,
} from "@/lib/audio-analysis";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleContext";
import { ChordKeyboardDiagram } from "./ChordKeyboardDiagram";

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

const MODE_CONFIG_ZH: Record<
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
    statusReady: "本地 BPM 与调性引擎 · 已就绪",
    dropTitle: "拖入 MP3 或 WAV 音频，获取完整速度（BPM）与调性分析报告",
    ctaLabel: "选择音频测算 BPM",
    sampleLabel: "加载 100 BPM 示例",
    notice:
      "全程在浏览器本地估算 · 自由速度（Rubato）、中途变速或无鼓点弱节奏曲目可能返回近似值或半速/倍速参考。",
  },
  key: {
    statusReady: "本地调性与 BPM 引擎 · 已就绪",
    dropTitle: "拖入 MP3 或 WAV 音频，获取大小调、Camelot 混音码与速度报告",
    ctaLabel: "选择音频检测调性",
    sampleLabel: "加载 C 大调示例",
    notice:
      "通过 12 音高能量谱（Chromagram）本地估算 · 中途转调、重失真或非标准定音歌曲可能出现多个候选调性。",
  },
  chord: {
    statusReady: "本地和弦检测引擎 · 已就绪",
    dropTitle: "拖入 MP3 或 WAV 音频，按时间轴检测和弦走向并同步钢琴键位",
    ctaLabel: "选择音频检测和弦",
    sampleLabel: "加载 C–Am–F–G 示例",
    notice:
      "浏览器本地估算（大/小三和弦）· 多乐器密集混音、七和弦/延伸和弦或重混响曲目可能返回近似和弦标记。",
  },
};

export function AudioAnalysisWorkbench({ mode }: AudioAnalysisWorkbenchProps) {
  const isZh = useLocale() === "zh";
  const cfg = isZh ? MODE_CONFIG_ZH[mode] : MODE_CONFIG[mode];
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

  // Interactive Track Analysis & Chord Practice controls
  const [speedMultiplier, setSpeedMultiplier] = useState(1.0);
  const [semitoneShift, setSemitoneShift] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copiedChords, setCopiedChords] = useState(false);
  const [loopSegment, setLoopSegment] = useState(false);
  const [loopTargetIdx, setLoopTargetIdx] = useState<number | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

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
            setBpmResult(detectBpm(buffer));
            setKeyResult(detectKey(buffer));
            setLoopTargetIdx(null);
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
    setLoopTargetIdx(idx);
    el.currentTime = seg.startSec;
    el.playbackRate = speedMultiplier;
    void el.play().catch(() => undefined);
  };

  const handleAudioTimeUpdate = () => {
    if (mode !== "chord" || !chordResult || chordResult.segments.length === 0) return;
    const el = audioElRef.current;
    if (!el) return;
    const t = el.currentTime;

    if (loopSegment && loopTargetIdx !== null) {
      const target = chordResult.segments[loopTargetIdx];
      if (target && t >= target.endSec) {
        el.currentTime = target.startSec;
        return;
      }
    }

    const foundIdx = chordResult.segments.findIndex(
      (seg) => t >= seg.startSec && t < seg.endSec
    );
    if (foundIdx !== -1 && foundIdx !== activeChordIdx) {
      setActiveChordIdx(foundIdx);
    }
  };

  const playTriadPreview = (midiNotes: number[]) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      for (const midi of midiNotes) {
        const freq = 440 * Math.pow(2, (midi - 69) / 12);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.9);
      }
      setTimeout(() => void ctx.close().catch(() => undefined), 1000);
    } catch {
      // Ignore Web Audio errors
    }
  };

  const handleCopyChords = async () => {
    if (!chordResult) return;
    const lines = [
      `Chord Progression — ${fileName || "Audio"}${
        semitoneShift !== 0
          ? ` (Transposed ${semitoneShift > 0 ? `+${semitoneShift}` : semitoneShift} st)`
          : ""
      }`,
      ...(bpmResult && keyResult && liveKey
        ? [`Key: ${liveKey.label} | Tempo: ${bpmResult.bpm} BPM`]
        : []),
      "",
      ...chordResult.segments.map((seg) => {
        const triad = getChordTriadInfo(seg.chord, semitoneShift);
        return `${formatTime(seg.startSec)} – ${formatTime(seg.endSec)}  |  ${triad.label}  (${triad.noteNames.join("-")})`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedChords(true);
      setTimeout(() => setCopiedChords(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleExportChordsMidi = () => {
    if (!chordResult || chordResult.segments.length === 0) return;
    const midiBytes = buildChordProgressionMidi(
      chordResult.segments,
      semitoneShift,
      bpmResult?.bpm ?? 120
    );
    const blob = new Blob([new Uint8Array(midiBytes)], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const base = (fileName || "chord-progression").replace(/\.[^/.]+$/, "");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${base}-chords.mid`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: "chord-detector" });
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
    setLoopTargetIdx(null);
    setLoopSegment(false);
    setIsAudioPlaying(false);
    setSpeedMultiplier(1.0);
    setSemitoneShift(0);
    setCopied(false);
    setCopiedChords(false);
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
          <span>
            {analyzing
              ? isZh
                ? "正在浏览器本地分析音频..."
                : "ANALYZING AUDIO LOCALLY..."
              : cfg.statusReady}
          </span>
        </div>

        {fileName && !analyzing ? (
          <div className="flex items-center gap-2">
            {audioBuffer ? (
              <button
                type="button"
                onClick={() => runAnalysis(audioBuffer)}
                className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-text transition-colors hover:border-accent"
              >
                {isZh ? "重新分析" : "Re-Analyze"}
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleReset}
              className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted transition-colors hover:border-studio-text hover:text-studio-text"
            >
              {isZh ? "更换文件" : "Start New File"}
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
                {isZh
                  ? "100% 浏览器本地 DSP 分析 · 毫秒级出结果 · 零文件上传"
                  : "Runs 100% locally in your browser · Instant DSP analysis · Zero uploads"}
              </p>
              <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-[#D6D3D1]">
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MP3</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.WAV (PCM)</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">
                  {isZh ? "浏览器本地分析" : "Browser DSP"}
                </span>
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
              <span>
                {isZh
                  ? "100% 浏览器本地处理，你的音频不会离开你的设备。"
                  : "Processed locally in your browser. Your audio never leaves your device."}
              </span>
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
              onTimeUpdate={handleAudioTimeUpdate}
              onPlay={() => setIsAudioPlaying(true)}
              onPause={() => setIsAudioPlaying(false)}
              onEnded={() => setIsAudioPlaying(false)}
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

        {/* Mode 3: Upgraded Interactive Chord Detector */}
        {mode === "chord" && chordResult && chordResult.segments.length > 0 ? (() => {
          const currentIdx = activeChordIdx ?? 0;
          const currentSeg = chordResult.segments[currentIdx] ?? chordResult.segments[0];
          const nextSeg = chordResult.segments[currentIdx + 1] ?? null;
          const currentTriad = getChordTriadInfo(currentSeg.chord, semitoneShift);
          const nextTriad = nextSeg ? getChordTriadInfo(nextSeg.chord, semitoneShift) : null;
          const transposedUnique = Array.from(
            new Set(
              chordResult.uniqueChords.map((c) => transposeChordLabel(c, semitoneShift))
            )
          );

          return (
            <div className="space-y-5 rounded-[14px] border border-studio-border bg-[#1A1816] p-5 sm:p-6">
              {/* Top Header: Summary Badges + Copy / Export MIDI */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-studio-muted">
                    {chordResult.segments.length} Chords
                  </span>
                  {liveKey ? (
                    <span className="rounded-md border border-studio-border bg-[#141312] px-2.5 py-1 font-mono text-xs text-studio-text">
                      Key: <strong className="text-accent">{liveKey.label}</strong>
                    </span>
                  ) : null}
                  {bpmResult ? (
                    <span className="rounded-md border border-studio-border bg-[#141312] px-2.5 py-1 font-mono text-xs text-studio-text">
                      Tempo: <strong>{bpmResult.bpm} BPM</strong>
                    </span>
                  ) : null}
                  <ConfidenceBadge level={chordResult.confidence} />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyChords()}
                    className="min-h-9 rounded-lg border border-studio-border bg-[#141312] px-3 font-mono text-xs text-studio-text transition-colors hover:border-accent"
                  >
                    {copiedChords
                      ? isZh
                        ? "已复制!"
                        : "Copied!"
                      : isZh
                        ? "复制和弦谱"
                        : "Copy Chords"}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportChordsMidi}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-accent px-3.5 font-display text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {isZh ? "导出和弦 .mid" : "Export Chords .mid"}
                  </button>
                </div>
              </div>

              {/* Live Chord Teleprompter: Now Playing + Piano Diagram + Next Up */}
              <div className="grid grid-cols-1 gap-4 rounded-[14px] border border-studio-border bg-[#141312] p-4 sm:p-5 lg:grid-cols-12">
                {/* Current Chord + Triad Notes */}
                <div className="flex flex-col justify-between gap-3 lg:col-span-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isAudioPlaying ? "animate-pulse bg-accent" : "bg-emerald-500"
                        }`}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-studio-muted">
                        {isAudioPlaying ? "Now Playing" : "Selected Chord"} ·{" "}
                        {formatTime(currentSeg.startSec)} – {formatTime(currentSeg.endSec)}
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-3">
                      <span className="font-display text-5xl font-bold tracking-tight text-white">
                        {currentTriad.label}
                      </span>
                      <span className="font-mono text-xs text-studio-muted">
                        {currentTriad.quality === "minor" ? "Minor triad" : "Major triad"}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      {currentTriad.noteNames.map((n, i) => (
                        <span
                          key={`${n}-${i}`}
                          className={`rounded px-2 py-0.5 font-mono text-xs font-semibold ${
                            i === 0
                              ? "bg-accent text-white"
                              : "border border-studio-border bg-[#1E1C1A] text-studio-text"
                          }`}
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => playTriadPreview(currentTriad.midiNotes)}
                    className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-lg border border-[#38342F] bg-[#1E1C1A] px-3 font-mono text-xs text-studio-text transition-colors hover:border-accent hover:text-white"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                    Hear {currentTriad.label} Piano Chord
                  </button>
                </div>

                {/* Piano Fingering Diagram */}
                <div className="flex flex-col items-center justify-center gap-2 border-y border-studio-border py-4 lg:col-span-5 lg:border-x lg:border-y-0 lg:px-4 lg:py-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-studio-muted">
                    Piano Keys ({currentTriad.noteNames.join(" · ")})
                  </span>
                  <ChordKeyboardDiagram
                    midiNotes={currentTriad.midiNotes}
                    chordLabel={currentTriad.label}
                  />
                </div>

                {/* Next Chord Preview */}
                <div className="flex flex-col justify-between gap-2 lg:col-span-3 lg:pl-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-studio-muted">
                    Next Chord
                  </span>
                  {nextSeg && nextTriad ? (
                    <button
                      type="button"
                      onClick={() => handlePlayChordSegment(nextSeg, currentIdx + 1)}
                      className="flex flex-col items-start rounded-xl border border-studio-border bg-[#1A1816] p-3.5 text-left transition-colors hover:border-accent"
                    >
                      <span className="font-display text-3xl font-bold text-studio-text">
                        {nextTriad.label}
                      </span>
                      <span className="mt-1 font-mono text-xs text-accent">
                        {nextTriad.noteNames.join(" · ")}
                      </span>
                      <span className="mt-1 font-mono text-[11px] text-studio-muted">
                        at {formatTime(nextSeg.startSec)} →
                      </span>
                    </button>
                  ) : (
                    <div className="rounded-xl border border-studio-border bg-[#1A1816] p-3.5 font-mono text-xs text-studio-muted">
                      End of track
                    </div>
                  )}
                </div>
              </div>

              {/* Practice Control Bar: Speed + Transpose + Loop */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-studio-border bg-[#141312] px-4 py-3">
                {/* Playback Speed */}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-studio-muted">
                    Speed
                  </span>
                  <div className="inline-flex rounded-lg border border-studio-border bg-[#1A1816] p-0.5">
                    {[0.5, 0.75, 1.0].map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setSpeedMultiplier(spd)}
                        className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                          speedMultiplier === spd
                            ? "bg-accent text-white"
                            : "text-studio-muted hover:text-studio-text"
                        }`}
                      >
                        {spd === 1 ? "1×" : `${spd}×`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transpose / Capo */}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-studio-muted">
                    Transpose
                  </span>
                  <div className="inline-flex items-center rounded-lg border border-studio-border bg-[#1A1816] p-0.5 font-mono text-xs">
                    <button
                      type="button"
                      aria-label="Transpose down one semitone"
                      onClick={() => setSemitoneShift((s) => Math.max(-6, s - 1))}
                      className="rounded px-2.5 py-1 text-studio-text hover:bg-[#262320]"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => setSemitoneShift(0)}
                      title="Click to reset transpose"
                      className="min-w-[54px] px-2 py-1 text-center font-semibold text-accent"
                    >
                      {semitoneShift > 0 ? `+${semitoneShift}` : semitoneShift} st
                    </button>
                    <button
                      type="button"
                      aria-label="Transpose up one semitone"
                      onClick={() => setSemitoneShift((s) => Math.min(6, s + 1))}
                      className="rounded px-2.5 py-1 text-studio-text hover:bg-[#262320]"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Loop Segment Toggle */}
                <button
                  type="button"
                  onClick={() => setLoopSegment((v) => !v)}
                  className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs font-semibold transition-colors ${
                    loopSegment
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-studio-border bg-[#1A1816] text-studio-muted hover:text-studio-text"
                  }`}
                >
                  <span>Loop Segment: {loopSegment ? "ON" : "OFF"}</span>
                </button>
              </div>

              {/* Unique Chords Summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <p className="text-studio-muted">
                  Unique chords:{" "}
                  <span className="font-mono font-semibold text-accent">
                    {transposedUnique.join(" · ")}
                  </span>
                </p>
                <span className="font-mono text-[11px] text-studio-muted">
                  Click any chord block to jump &amp; play along
                </span>
              </div>

              {/* Interactive Chord Timeline Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                {chordResult.segments.map((seg, idx) => {
                  const isActive = currentIdx === idx;
                  const triad = getChordTriadInfo(seg.chord, semitoneShift);
                  const segDur = Math.max(0.5, seg.endSec - seg.startSec);
                  return (
                    <button
                      key={`${seg.chord}-${seg.startSec}-${idx}`}
                      type="button"
                      onClick={() => handlePlayChordSegment(seg, idx)}
                      className={`group flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left transition-all ${
                        isActive
                          ? "border-accent bg-[#2B1D17] text-white shadow-[0_0_0_1px_rgba(217,78,31,0.35)]"
                          : "border-studio-border bg-[#141312] text-studio-text hover:border-accent/70 hover:bg-[#1C1917]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-display text-2xl font-bold">
                          {triad.label}
                        </span>
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] transition-colors ${
                            isActive
                              ? "bg-accent text-white"
                              : "bg-[#24211E] text-studio-muted group-hover:bg-accent/20 group-hover:text-accent"
                          }`}
                        >
                          ▶
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-accent">
                        {triad.noteNames.join(" · ")}
                      </span>
                      <div className="flex w-full items-center justify-between font-mono text-[11px] text-studio-muted">
                        <span>
                          {formatTime(seg.startSec)} – {formatTime(seg.endSec)}
                        </span>
                        <span>{segDur.toFixed(1)}s</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
                {cfg.notice}
              </p>
            </div>
          );
        })() : null}

        {!hasResult && analyzing ? (
          <div className="rounded-lg border border-studio-border bg-[#1A1816] px-4 py-6 text-center font-mono text-xs text-studio-muted">
            Running local browser audio analysis...
          </div>
        ) : null}
      </div>
    </div>
  );
}
