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
import {
  buildMusicXml,
  transposeAndFilterNotes,
  type SheetClefMode,
  type SheetNoteLabelMode,
} from "@/lib/midi-to-sheet";
import { createMidiPlaybackController, type MidiPlaybackController } from "@/lib/midi-player";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleContext";
import type { Locale } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";
import { SheetMusicView } from "./SheetMusicView";
import { WaveformTrimmer } from "./WaveformTrimmer";

const MAX_FILE_SIZE_MB = 50;
const SUPPORTED_EXTS = new Set(["mp3", "wav", "m4a", "ogg", "flac", "webm", "aac"]);
const FORMAT_BADGES = ["MP3", "WAV", "M4A", "FLAC", "OGG"];
const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25] as const;

const EXTRA_LABELS: Record<
  Locale,
  {
    statusReady: string;
    convertCta: string;
    reTrimBtn: string;
    newAudioBtn: string;
    dropTitle: string;
  }
> = {
  en: {
    statusReady: "LOCAL AI MP3-TO-SHEET ENGINE · READY",
    convertCta: "Convert to Sheet Music",
    reTrimBtn: "Adjust Trim / Quality",
    newAudioBtn: "New Audio File",
    dropTitle: "Drop your MP3, WAV, or M4A to generate interactive sheet music",
  },
  zh: {
    statusReady: "本地 AI 音频转五线谱引擎 · 已就绪",
    convertCta: "一键转换为五线谱",
    reTrimBtn: "调整裁剪 / 精度",
    newAudioBtn: "换一首音频",
    dropTitle: "拖入 MP3、WAV 或 M4A 音频，一键生成可打印五线谱",
  },
  "zh-TW": {
    statusReady: "本機 AI 音訊轉五線譜引擎 · 已就緒",
    convertCta: "一鍵轉為五線譜",
    reTrimBtn: "調整裁切 / 精細度",
    newAudioBtn: "更換音訊檔",
    dropTitle: "拖曳 MP3、WAV 或 M4A 音訊，一鍵產生互動鋼琴五線譜",
  },
  fr: {
    statusReady: "MOTEUR IA LOCAL MP3 VERS PARTITION · PRÊT",
    convertCta: "Convertir en partition",
    reTrimBtn: "Ajuster découpe / précision",
    newAudioBtn: "Autre fichier audio",
    dropTitle: "Déposez un MP3, WAV ou M4A pour générer une partition interactive",
  },
  de: {
    statusReady: "LOKALE KI-MP3-ZU-NOTEN-ENGINE · BEREIT",
    convertCta: "In Noten umwandeln",
    reTrimBtn: "Schnitt / Qualität anpassen",
    newAudioBtn: "Neue Audiodatei",
    dropTitle: "MP3, WAV oder M4A ablegen, um interaktive Klaviernoten zu erstellen",
  },
  es: {
    statusReady: "MOTOR IA LOCAL MP3 A PARTITURA · LISTO",
    convertCta: "Convertir a partitura",
    reTrimBtn: "Ajustar recorte / precisión",
    newAudioBtn: "Otro archivo de audio",
    dropTitle: "Suelta tu MP3, WAV o M4A para generar partitura interactiva",
  },
  ja: {
    statusReady: "ローカル AI MP3→楽譜エンジン · 準備完了",
    convertCta: "楽譜に変換する",
    reTrimBtn: "範囲・精度を調整",
    newAudioBtn: "別の音声を開く",
    dropTitle: "MP3・WAV・M4A をドロップしてインタラクティブ楽譜を作成",
  },
  ko: {
    statusReady: "로컬 AI MP3→악보 엔진 · 준비 완료",
    convertCta: "악보로 변환하기",
    reTrimBtn: "구간 / 정밀도 조정",
    newAudioBtn: "다른 오디오 열기",
    dropTitle: "MP3, WAV 또는 M4A를 올려 인터랙티브 피아노 악보를 만드세요",
  },
  pt: {
    statusReady: "MOTOR IA LOCAL MP3 PARA PARTITURA · PRONTO",
    convertCta: "Converter em Partitura",
    reTrimBtn: "Ajustar corte / precisão",
    newAudioBtn: "Outro arquivo de áudio",
    dropTitle: "Solte seu MP3, WAV ou M4A para gerar partitura interativa",
  },
  ru: {
    statusReady: "ЛОКАЛЬНЫЙ ИИ MP3 В НОТЫ · ГОТОВ",
    convertCta: "Преобразовать в ноты",
    reTrimBtn: "Изменить обрезку / точность",
    newAudioBtn: "Другой аудиофайл",
    dropTitle: "Перетащите MP3, WAV или M4A для создания живых фортепианных нот",
  },
  it: {
    statusReady: "MOTORE IA LOCALE MP3 IN SPARTITO · PRONTO",
    convertCta: "Converti in spartito",
    reTrimBtn: "Modifica ritaglio / qualità",
    newAudioBtn: "Nuovo file audio",
    dropTitle: "Trascina MP3, WAV o M4A per generare uno spartito interattivo",
  },
  id: {
    statusReady: "MESIN AI LOKAL MP3 KE PARTITUR · SIAP",
    convertCta: "Ubah ke Partitur",
    reTrimBtn: "Atur Potongan / Kualitas",
    newAudioBtn: "File Audio Baru",
    dropTitle: "Letakkan MP3, WAV, atau M4A untuk membuat partitur piano interaktif",
  },
  vi: {
    statusReady: "BỘ CHUYỂN AI CỤC BỘ MP3 SANG BẢN NHẠC · SẴN SÀNG",
    convertCta: "Chuyển sang bản nhạc",
    reTrimBtn: "Chỉnh đoạn cắt / độ chi tiết",
    newAudioBtn: "Chọn tệp âm thanh khác",
    dropTitle: "Thả MP3, WAV hoặc M4A để tạo bản nhạc piano tương tác",
  },
  th: {
    statusReady: "เอนจิน AI แปลง MP3 เป็นโน้ตเพลงในเครื่อง · พร้อมใช้งาน",
    convertCta: "แปลงเป็นโน้ตเพลง",
    reTrimBtn: "ปรับช่วงตัด / ความละเอียด",
    newAudioBtn: "เลือกไฟล์เสียงใหม่",
    dropTitle: "วางไฟล์ MP3, WAV หรือ M4A เพื่อสร้างโน้ตเพลงเปียโนโต้ตอบ",
  },
  tr: {
    statusReady: "YEREL YAPAY ZEKÂ MP3'TEN NOTAYA MOTORU · HAZIR",
    convertCta: "Notaya Dönüştür",
    reTrimBtn: "Kırpma / Hassasiyet Ayarla",
    newAudioBtn: "Yeni Ses Dosyası",
    dropTitle: "İnteraktif piyano notası oluşturmak için MP3, WAV veya M4A bırakın",
  },
};

export function Mp3ToSheetWorkbench() {
  const locale = useLocale();
  const fullUi = getUiCopy(locale);
  const wbUi = fullUi.workbench;
  const sheetUi = fullUi.midiToSheet;
  const extra = EXTRA_LABELS[locale];

  // Input state
  const [inputMode, setInputMode] = useState<"upload" | "record">("upload");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [waveform, setWaveform] = useState<number[]>([]);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);
  const [quality, setQuality] = useState<TranscriptionQuality>("clean");

  // Mic recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSec, setRecordSec] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Transcription state
  const [phase, setPhase] = useState<ConversionPhase>("idle");
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sheet music state
  const [sheetResult, setSheetResult] = useState<ConversionResult | null>(null);
  const [scoreTitle, setScoreTitle] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);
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
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const stopPlayback = useCallback((resetHead = false) => {
    playerRef.current?.stop();
    setIsPlaying(false);
    if (resetHead) setPlayhead(0);
  }, []);

  const playableNotes = useMemo(() => {
    if (!sheetResult) return [];
    const filtered = transposeAndFilterNotes(sheetResult.notes, transposeSemitones, clefMode);
    return filtered.length > 0
      ? filtered
      : transposeAndFilterNotes(sheetResult.notes, transposeSemitones, "grand");
  }, [sheetResult, transposeSemitones, clefMode]);

  const startPlaybackFrom = useCallback(
    async (offsetSec: number, rateOverride?: number) => {
      if (!sheetResult || !playerRef.current) return;
      const clampedOffset = Math.max(0, Math.min(sheetResult.durationSec - 0.1, offsetSec));
      const rate = rateOverride ?? playbackRate;
      setPlayhead(clampedOffset);
      setIsPlaying(true);
      trackEvent("midi_preview_play", { page: "mp3-to-sheet-music" });
      await playerRef.current.play(
        playableNotes,
        sheetResult.durationSec,
        0.8,
        (sec) => setPlayhead(sec),
        () => {
          setIsPlaying(false);
          setPlayhead(0);
        },
        { startOffsetSec: clampedOffset, playbackRate: rate }
      );
    },
    [sheetResult, playableNotes, playbackRate]
  );

  const handleFile = useCallback(
    async (file: File) => {
      stopPlayback(true);
      setErrorMsg(null);
      setPhase("idle");
      setProgressPct(null);
      setSheetResult(null);

      trackEvent("upload_started", { page: "mp3-to-sheet-music" });

      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isSupportedType = SUPPORTED_EXTS.has(ext) || file.type.startsWith("audio/");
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
        trackEvent("upload_success", { page: "mp3-to-sheet-music", format: ext || "audio" });
      } catch (err) {
        const code = err instanceof Error ? err.message : "";
        setErrorMsg(
          code === "EMPTY_FILE"
            ? "This file appears to be empty."
            : "Unable to decode this audio file in your browser."
        );
      }
    },
    [audioUrl, stopPlayback]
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
        const recordedFile = new File([blob], `mic-${timestamp}.webm`, { type: blob.type });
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

  const handleConvertToSheet = async () => {
    if (!audioBuffer || !selectedFile) return;
    stopPlayback(true);
    setErrorMsg(null);

    if (trimStart > 0 || trimEnd < audioBuffer.duration - 0.5) {
      trackEvent("trim_used", { page: "mp3-to-sheet-music" });
    }
    trackEvent("conversion_started", { page: "mp3-to-sheet-music" });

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
      setSheetResult(output);
      setScoreTitle(selectedFile.name.replace(/\.[^/.]+$/, ""));
      setTransposeSemitones(0);
      setPlaybackRate(1);
      setZoom(1);
      trackEvent("conversion_success", { page: "mp3-to-sheet-music" });
    } catch (err) {
      setPhase("failed");
      setProgressPct(null);
      trackEvent("conversion_failed", { page: "mp3-to-sheet-music" });
      const msg = err instanceof Error ? err.message : "";
      setErrorMsg(
        msg === "NO_NOTES_DETECTED"
          ? "No clear notes detected. Try Balanced/Detailed quality or trim to a cleaner phrase."
          : "Conversion stopped. Try trimming to a shorter clip and retry."
      );
    }
  };

  const handleLoadSample = async () => {
    stopPlayback(true);
    setErrorMsg(null);
    trackEvent("example_click", { page: "mp3-to-sheet-music", location: "workbench" });
    const sample = await createSamplePianoResult();
    setSheetResult(sample);
    setScoreTitle(sample.fileName.replace(/\.[^/.]+$/, ""));
    setTransposeSemitones(0);
    setClefMode("grand");
    setPlaybackRate(1);
    setZoom(1);
  };

  const handleTogglePlay = async () => {
    if (!sheetResult) return;
    if (isPlaying) {
      stopPlayback(false);
      return;
    }
    const startAt = playhead >= sheetResult.durationSec - 0.15 ? 0 : playhead;
    await startPlaybackFrom(startAt);
  };

  const handleSeek = (sec: number) => {
    if (!sheetResult) return;
    const clamped = Math.max(0, Math.min(sheetResult.durationSec, sec));
    setPlayhead(clamped);
    void startPlaybackFrom(clamped);
  };

  const handleSpeedChange = (nextRate: number) => {
    setPlaybackRate(nextRate);
    if (isPlaying) {
      void startPlaybackFrom(playhead, nextRate);
    }
  };

  const handleDownloadMusicXml = () => {
    if (!sheetResult) return;
    const effectiveTitle = scoreTitle.trim() || sheetResult.fileName;
    const xml = buildMusicXml(
      sheetResult.notes,
      effectiveTitle,
      sheetResult.bpm ?? 120,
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
    trackEvent("midi_download", { page: "mp3-to-sheet-music" });
  };

  const handleDownloadSvg = () => {
    if (!sheetResult || !svgRef.current) return;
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
    const base = (scoreTitle.trim() || sheetResult.fileName).replace(/\.[^/.]+$/, "") || "sheet-music";
    a.href = url;
    a.download = `${base}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadMidi = () => {
    if (!sheetResult) return;
    const bytes = new Uint8Array(sheetResult.midiBytes.length);
    bytes.set(sheetResult.midiBytes);
    const blob = new Blob([bytes], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = (scoreTitle.trim() || sheetResult.fileName).replace(/\.[^/.]+$/, "") || "sheet-music";
    a.href = url;
    a.download = `${base}.mid`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: "mp3-to-sheet-music" });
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

  const handleResetAll = () => {
    stopPlayback(true);
    setSheetResult(null);
    setSelectedFile(null);
    setAudioBuffer(null);
    setWaveform([]);
    setPhase("idle");
    setProgressPct(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isBusy =
    phase === "processing_audio" ||
    phase === "loading_model" ||
    phase === "converting_notes" ||
    phase === "generating_midi";

  return (
    <div
      id="workbench"
      className="w-full overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${isBusy ? "animate-pulse bg-amber-400" : "bg-emerald-500"}`}
          />
          <span>{isBusy ? wbUi.phases[phase] : extra.statusReady}</span>
        </div>

        {sheetResult && (
          <div className="flex flex-wrap items-center gap-2">
            {audioBuffer && (
              <button
                type="button"
                onClick={() => {
                  stopPlayback(true);
                  setSheetResult(null);
                  setPhase("idle");
                }}
                className="rounded-lg border border-studio-border bg-studio px-3 py-1.5 text-xs font-medium text-studio-text transition-colors hover:border-accent"
              >
                {extra.reTrimBtn}
              </button>
            )}
            <button
              type="button"
              onClick={handleResetAll}
              className="rounded-lg border border-studio-border bg-studio px-3 py-1.5 text-xs font-medium text-studio-text transition-colors hover:border-accent"
            >
              {extra.newAudioBtn}
            </button>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6">
        <input
          ref={fileInputRef}
          type="file"
          accept=".mp3,.wav,.m4a,.ogg,.flac,.webm,audio/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleFile(file);
          }}
        />

        {!sheetResult ? (
          <div className="flex flex-col gap-5">
            {/* Upload / Mic Tabs */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => setInputMode("upload")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  inputMode === "upload"
                    ? "border-accent/60 bg-accent/15 text-studio-text"
                    : "border-studio-border bg-studio-panel text-studio-muted hover:text-studio-text"
                }`}
              >
                <span>↑</span> {wbUi.uploadAudio}
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => setInputMode("record")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  inputMode === "record"
                    ? "border-accent/60 bg-accent/15 text-studio-text"
                    : "border-studio-border bg-studio-panel text-studio-muted hover:text-studio-text"
                }`}
              >
                <span>●</span> {wbUi.recordMic}
              </button>
            </div>

            {inputMode === "record" ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-studio-border bg-studio-panel/50 px-5 py-10 text-center">
                <p className="mb-4 max-w-[44ch] text-sm text-studio-muted">{wbUi.recordPrompt}</p>
                {isRecording ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-4 py-1.5 font-mono text-sm font-semibold text-red-300">
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
                      {wbUi.recordingPrefix} {formatTime(recordSec)}
                    </div>
                    <button
                      type="button"
                      onClick={handleStopRecording}
                      className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                    >
                      {wbUi.stopRecording}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleStartRecording}
                    className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    {wbUi.startRecording}
                  </button>
                )}
              </div>
            ) : !audioBuffer || !selectedFile ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) void handleFile(file);
                }}
                className={`flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-10 text-center transition-colors ${
                  dragActive
                    ? "border-accent bg-accent/10"
                    : "border-studio-border bg-studio-panel/40 hover:border-studio-muted"
                }`}
              >
                <p className="mb-2 text-lg font-semibold text-studio-text">{extra.dropTitle}</p>
                <p className="mb-4 font-mono text-xs text-studio-muted">{sheetUi.dropSub}</p>
                <div className="mb-6 flex flex-wrap justify-center gap-1.5">
                  {FORMAT_BADGES.map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded bg-studio-panel px-2 py-0.5 font-mono text-[11px] font-medium text-studio-muted border border-studio-border"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    {wbUi.chooseAudioFile}
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="rounded-xl border border-studio-border bg-studio-panel px-5 py-3 text-sm font-medium text-studio-text transition-colors hover:border-accent"
                  >
                    {sheetUi.loadSample}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <WaveformTrimmer
                  fileName={selectedFile.name}
                  waveform={waveform}
                  durationSec={audioBuffer.duration}
                  trimStart={trimStart}
                  trimEnd={trimEnd}
                  audioUrl={audioUrl}
                  disabled={isBusy}
                  onChange={(s, e) => {
                    setTrimStart(s);
                    setTrimEnd(e);
                  }}
                  onRemove={handleResetAll}
                />

                {/* Quality + Target Staff Settings */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-studio-border bg-studio-panel px-4 py-3">
                    <span className="text-xs font-medium text-studio-muted">
                      {wbUi.qualityLabel}
                    </span>
                    <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                      {(Object.keys(QUALITY_PRESETS) as TranscriptionQuality[]).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          disabled={isBusy}
                          onClick={() => setQuality(preset)}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                            quality === preset
                              ? "bg-accent text-white"
                              : "text-studio-muted hover:text-studio-text"
                          }`}
                        >
                          {wbUi.qualityNames[preset]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-studio-border bg-studio-panel px-4 py-3">
                    <span className="text-xs font-medium text-studio-muted">
                      {sheetUi.staffLabel}
                    </span>
                    <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                      {(
                        [
                          { id: "grand", label: sheetUi.staffGrand },
                          { id: "treble", label: sheetUi.staffTreble },
                          { id: "bass", label: sheetUi.staffBass },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          disabled={isBusy}
                          onClick={() => setClefMode(item.id)}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                            clefMode === item.id
                              ? "bg-accent text-white"
                              : "text-studio-muted hover:text-studio-text"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Progress Bar during AI transcription */}
                {isBusy && (
                  <div className="rounded-xl border border-studio-border bg-studio-panel px-4 py-3">
                    <div className="mb-1.5 flex items-center justify-between text-xs text-studio-muted">
                      <span>{wbUi.phases[phase]}</span>
                      {progressPct !== null && (
                        <span className="font-mono text-studio-text">{progressPct}%</span>
                      )}
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-studio">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-300"
                        style={{ width: `${progressPct ?? 18}%` }}
                      />
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleConvertToSheet}
                  className="w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
                >
                  {isBusy ? wbUi.phases[phase] : extra.convertCta}
                </button>
              </div>
            )}

            <p className="text-center font-mono text-[11px] text-studio-muted">
              {wbUi.localFootnote}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {/* Engraving & Practice Toolbar */}
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-studio-border bg-studio-panel px-4 py-3">
              {/* Editable Score Title */}
              <input
                type="text"
                value={scoreTitle}
                onChange={(e) => setScoreTitle(e.target.value)}
                placeholder={sheetUi.titlePlaceholder}
                aria-label={sheetUi.titlePlaceholder}
                className="min-w-[160px] flex-1 rounded-lg border border-studio-border bg-studio px-3 py-1.5 text-xs font-medium text-studio-text outline-none focus:border-accent"
              />

              {/* Staff Toggle */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[11px] text-studio-muted">{sheetUi.staffLabel}</span>
                <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                  {(
                    [
                      { id: "grand", label: sheetUi.staffGrand },
                      { id: "treble", label: sheetUi.staffTreble },
                      { id: "bass", label: sheetUi.staffBass },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        stopPlayback(false);
                        setClefMode(item.id);
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        clefMode === item.id
                          ? "bg-accent text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Note Names Toggle */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[11px] text-studio-muted">{sheetUi.noteNamesLabel}</span>
                <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                  {(
                    [
                      { id: "off", label: sheetUi.noteNamesOff },
                      { id: "letter", label: "C D E" },
                      { id: "solfege", label: "Do Re" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setNoteLabelMode(item.id)}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        noteLabelMode === item.id
                          ? "bg-accent text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transpose */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[11px] text-studio-muted">{sheetUi.transposeLabel}</span>
                <div className="inline-flex items-center rounded-lg border border-studio-border bg-studio p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setTransposeSemitones((v) => Math.max(-6, v - 1));
                    }}
                    className="h-6 w-6 rounded text-xs text-studio-text hover:bg-studio-panel"
                    aria-label="Transpose down"
                  >
                    −
                  </button>
                  <span className="min-w-[34px] text-center font-mono text-[11px] text-studio-text">
                    {transposeSemitones > 0 ? `+${transposeSemitones}` : transposeSemitones}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setTransposeSemitones((v) => Math.min(6, v + 1));
                    }}
                    className="h-6 w-6 rounded text-xs text-studio-text hover:bg-studio-panel"
                    aria-label="Transpose up"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Speed */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[11px] text-studio-muted">{sheetUi.speedLabel}</span>
                <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleSpeedChange(rate)}
                      className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                        playbackRate === rate
                          ? "bg-accent text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {rate}×
                    </button>
                  ))}
                </div>
              </div>

              {/* Zoom */}
              <div className="inline-flex items-center rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out"
                  className="h-6 w-6 rounded text-xs text-studio-text hover:bg-studio-panel"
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
                  className="h-6 w-6 rounded text-xs text-studio-text hover:bg-studio-panel"
                >
                  +
                </button>
              </div>
            </div>

            {/* Interactive Sheet Music Canvas */}
            <SheetMusicView
              notes={sheetResult.notes}
              title={scoreTitle.trim() || sheetResult.fileName}
              bpm={sheetResult.bpm ?? 120}
              zoom={zoom}
              playheadSec={playhead}
              isPlaying={isPlaying}
              clefMode={clefMode}
              noteLabelMode={noteLabelMode}
              transposeSemitones={transposeSemitones}
              onSeekToSec={handleSeek}
              svgRef={svgRef}
            />

            {/* Bottom Playback + 4-in-1 Export Bar */}
            <div className="flex flex-col gap-4 rounded-xl border border-studio-border bg-studio-panel px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover"
                  aria-label={isPlaying ? "Pause playback" : "Play sheet music"}
                >
                  {isPlaying ? "❚❚" : "▶"}
                </button>
                <div className="flex flex-1 flex-col gap-1">
                  <input
                    type="range"
                    min={0}
                    max={Math.max(0.1, sheetResult.durationSec)}
                    step={0.05}
                    value={Math.min(playhead, sheetResult.durationSec)}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-accent"
                    aria-label="Seek sheet playback"
                  />
                  <div className="flex items-center justify-between font-mono text-[11px] text-studio-muted">
                    <span>
                      {formatTime(playhead)} / {formatTime(sheetResult.durationSec)}
                    </span>
                    <span>{sheetUi.listenWhileReading}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintSheet}
                  className="rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  {sheetUi.printPdf}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMusicXml}
                  className="rounded-xl border border-studio-border bg-studio px-3.5 py-2.5 text-xs font-semibold text-studio-text transition-colors hover:border-accent"
                >
                  {sheetUi.downloadMusicXml}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="rounded-xl border border-studio-border bg-studio px-3.5 py-2.5 text-xs font-semibold text-studio-text transition-colors hover:border-accent"
                >
                  {sheetUi.downloadSvg}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMidi}
                  className="rounded-xl border border-studio-border bg-studio px-3.5 py-2.5 text-xs font-semibold text-studio-text transition-colors hover:border-accent"
                >
                  {wbUi.downloadMid}
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-studio-muted">{sheetUi.resultFootnote}</p>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
          >
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  );
}
