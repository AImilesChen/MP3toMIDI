"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  buildDualHandMidiBytes,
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
import type { Locale } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";
import { PianoRoll } from "./PianoRoll";
import { WaveformTrimmer } from "./WaveformTrimmer";

const MAX_FILE_SIZE_MB = 50;
const SUPPORTED_EXTS = new Set(["mp3", "wav", "m4a", "ogg", "flac", "webm", "aac"]);
const FORMAT_BADGES = ["MP3", "WAV", "M4A", "FLAC", "OGG"];
const SPLIT_POINTS = [
  { midi: 55, label: "G3" },
  { midi: 60, label: "C4" },
  { midi: 64, label: "E4" },
] as const;
const SPEED_OPTIONS = [0.5, 0.75, 1] as const;

type HandFilter = "both" | "right" | "left";

const PIANO_LABELS: Record<
  Locale,
  {
    statusReady: string;
    splitPointLabel: string;
    convertCta: string;
    rightHand: string;
    leftHand: string;
    bothHands: string;
    downloadDualMid: string;
    downloadSingleMid: string;
    dropTitle: string;
    handPreviewLabel: string;
  }
> = {
  en: {
    statusReady: "LOCAL PIANO-TO-MIDI ENGINE (2-TRACK) · READY",
    splitPointLabel: "Hand Split",
    convertCta: "Convert Piano to 2-Track MIDI",
    rightHand: "Right Hand",
    leftHand: "Left Hand",
    bothHands: "Both",
    downloadDualMid: "Download 2-Track .mid (Synthesia)",
    downloadSingleMid: "Single-Track .mid",
    dropTitle: "Drop your piano MP3, WAV, or M4A recording here",
    handPreviewLabel: "Listen",
  },
  zh: {
    statusReady: "本地钢琴转双轨 MIDI 引擎 · 已就绪",
    splitPointLabel: "左右手分界",
    convertCta: "转换为钢琴双轨 MIDI",
    rightHand: "右手",
    leftHand: "左手",
    bothHands: "双手",
    downloadDualMid: "下载双轨 .mid（Synthesia）",
    downloadSingleMid: "单轨 .mid",
    dropTitle: "拖入钢琴 MP3、WAV 或 M4A 录音文件",
    handPreviewLabel: "试听声部",
  },
  "zh-TW": {
    statusReady: "本機鋼琴轉雙軌 MIDI 引擎 · 已就緒",
    splitPointLabel: "左右手分界",
    convertCta: "轉為鋼琴雙軌 MIDI",
    rightHand: "右手",
    leftHand: "左手",
    bothHands: "雙手",
    downloadDualMid: "下載雙軌 .mid（Synthesia）",
    downloadSingleMid: "單軌 .mid",
    dropTitle: "拖曳鋼琴 MP3、WAV 或 M4A 錄音檔案到此處",
    handPreviewLabel: "試聽聲部",
  },
  fr: {
    statusReady: "MOTEUR PIANO VERS MIDI (2 PISTES) · PRÊT",
    splitPointLabel: "Séparation",
    convertCta: "Convertir en MIDI 2 pistes",
    rightHand: "Main droite",
    leftHand: "Main gauche",
    bothHands: "2 mains",
    downloadDualMid: "Télécharger .mid 2 pistes (Synthesia)",
    downloadSingleMid: ".mid 1 piste",
    dropTitle: "Déposez votre enregistrement piano MP3, WAV ou M4A",
    handPreviewLabel: "Écoute",
  },
  de: {
    statusReady: "LOKALE KLAVIER-ZU-MIDI-ENGINE (2 SPUREN) · BEREIT",
    splitPointLabel: "Split-Punkt",
    convertCta: "In 2-Spur-Klavier-MIDI umwandeln",
    rightHand: "Rechte Hand",
    leftHand: "Linke Hand",
    bothHands: "Beide",
    downloadDualMid: "2-Spur-.mid laden (Synthesia)",
    downloadSingleMid: "1-Spur-.mid",
    dropTitle: "Klavieraufnahme (MP3, WAV oder M4A) hier ablegen",
    handPreviewLabel: "Hören",
  },
  es: {
    statusReady: "MOTOR PIANO A MIDI (2 PISTAS) · LISTO",
    splitPointLabel: "División",
    convertCta: "Convertir piano a MIDI 2 pistas",
    rightHand: "Mano der.",
    leftHand: "Mano izq.",
    bothHands: "Ambas",
    downloadDualMid: "Descargar .mid 2 pistas (Synthesia)",
    downloadSingleMid: ".mid 1 pista",
    dropTitle: "Suelta tu grabación de piano MP3, WAV o M4A aquí",
    handPreviewLabel: "Escuchar",
  },
  ja: {
    statusReady: "ローカルピアノ→2トラック MIDI エンジン · 準備完了",
    splitPointLabel: "左右分割点",
    convertCta: "両手 2トラック MIDI に変換",
    rightHand: "右手",
    leftHand: "左手",
    bothHands: "両手",
    downloadDualMid: "2トラック .mid 保存 (Synthesia)",
    downloadSingleMid: "1トラック .mid",
    dropTitle: "ピアノ演奏の MP3・WAV・M4A をここにドロップ",
    handPreviewLabel: "再生パート",
  },
  ko: {
    statusReady: "로컬 피아노→2트랙 MIDI 엔진 · 준비 완료",
    splitPointLabel: "양손 기준음",
    convertCta: "피아노 2트랙 MIDI 변환",
    rightHand: "오른손",
    leftHand: "왼손",
    bothHands: "양손",
    downloadDualMid: "2트랙 .mid 다운로드 (Synthesia)",
    downloadSingleMid: "1트랙 .mid",
    dropTitle: "피아노 MP3, WAV 또는 M4A 녹음을 여기에 놓으세요",
    handPreviewLabel: "미리듣기",
  },
  pt: {
    statusReady: "MOTOR PIANO PARA MIDI (2 FAIXAS) · PRONTO",
    splitPointLabel: "Ponto de divisão",
    convertCta: "Converter piano em MIDI 2 faixas",
    rightHand: "Mão direita",
    leftHand: "Mão esquerda",
    bothHands: "Ambas",
    downloadDualMid: "Baixar .mid 2 faixas (Synthesia)",
    downloadSingleMid: ".mid 1 faixa",
    dropTitle: "Solte sua gravação de piano MP3, WAV ou M4A aqui",
    handPreviewLabel: "Ouvir",
  },
  ru: {
    statusReady: "ЛОКАЛЬНЫЙ ДВИЖОК ПИАНИНО В MIDI (2 ДОРОЖКИ) · ГОТОВ",
    splitPointLabel: "Точка деления",
    convertCta: "В 2-дорожечный MIDI для пианино",
    rightHand: "Правая рука",
    leftHand: "Левая рука",
    bothHands: "Обе",
    downloadDualMid: "Скачать 2-дорожечный .mid (Synthesia)",
    downloadSingleMid: "1 дорожка .mid",
    dropTitle: "Перетащите запись пианино MP3, WAV или M4A сюда",
    handPreviewLabel: "Слушать",
  },
  it: {
    statusReady: "MOTORE PIANO IN MIDI (2 TRACCE) · PRONTO",
    splitPointLabel: "Punto split",
    convertCta: "Converti piano in MIDI a 2 tracce",
    rightHand: "Mano destra",
    leftHand: "Mano sinistra",
    bothHands: "Entrambe",
    downloadDualMid: "Scarica .mid 2 tracce (Synthesia)",
    downloadSingleMid: ".mid 1 traccia",
    dropTitle: "Trascina qui la tua registrazione di pianoforte MP3, WAV o M4A",
    handPreviewLabel: "Ascolta",
  },
  id: {
    statusReady: "MESIN PIANO KE MIDI (2 TRACK) · SIAP",
    splitPointLabel: "Titik Pisah",
    convertCta: "Ubah Piano ke MIDI 2 Track",
    rightHand: "Tangan Kanan",
    leftHand: "Tangan Kiri",
    bothHands: "Keduanya",
    downloadDualMid: "Unduh .mid 2 Track (Synthesia)",
    downloadSingleMid: ".mid 1 Track",
    dropTitle: "Letakkan rekaman piano MP3, WAV, atau M4A di sini",
    handPreviewLabel: "Dengar",
  },
  vi: {
    statusReady: "BỘ CHUYỂN PIANO SANG MIDI (2 TRACK) · SẴN SÀNG",
    splitPointLabel: "Điểm tách tay",
    convertCta: "Chuyển piano sang MIDI 2 track",
    rightHand: "Tay phải",
    leftHand: "Tay trái",
    bothHands: "Hai tay",
    downloadDualMid: "Tải .mid 2 track (Synthesia)",
    downloadSingleMid: ".mid 1 track",
    dropTitle: "Thả bản thu piano MP3, WAV hoặc M4A vào đây",
    handPreviewLabel: "Nghe",
  },
  th: {
    statusReady: "เอนจินแปลงเปียโนเป็น MIDI 2 แทร็ก · พร้อมใช้งาน",
    splitPointLabel: "จุดแยกมือ",
    convertCta: "แปลงเปียโนเป็น MIDI 2 แทร็ก",
    rightHand: "มือขวา",
    leftHand: "มือซ้าย",
    bothHands: "สองมือ",
    downloadDualMid: "ดาวน์โหลด .mid 2 แทร็ก (Synthesia)",
    downloadSingleMid: ".mid 1 แทร็ก",
    dropTitle: "วางไฟล์เสียงเปียโน MP3, WAV หรือ M4A ที่นี่",
    handPreviewLabel: "ฟังเสียง",
  },
  tr: {
    statusReady: "YEREL PİYANO-MIDI MOTORU (2 KANAL) · HAZIR",
    splitPointLabel: "El Ayrımı",
    convertCta: "2 Kanallı Piyano MIDI'ye Çevir",
    rightHand: "Sağ El",
    leftHand: "Sol El",
    bothHands: "İki El",
    downloadDualMid: "2 Kanallı .mid İndir (Synthesia)",
    downloadSingleMid: "Tek Kanal .mid",
    dropTitle: "Piyano MP3, WAV veya M4A kaydınızı buraya bırakın",
    handPreviewLabel: "Dinle",
  },
};

export function PianoToMidiWorkbench() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const wbUi = ui.workbench;
  const pianoUi = PIANO_LABELS[locale];

  const [inputMode, setInputMode] = useState<"upload" | "record">("upload");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [waveform, setWaveform] = useState<number[]>([]);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);
  const [quality, setQuality] = useState<TranscriptionQuality>("balanced");
  const [splitMidi, setSplitMidi] = useState<number>(60);

  // Mic recording
  const [isRecording, setIsRecording] = useState(false);
  const [recordSec, setRecordSec] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Transcription & playback
  const [phase, setPhase] = useState<ConversionPhase>("idle");
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [handFilter, setHandFilter] = useState<HandFilter>("both");
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);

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

  const stopPlayback = useCallback((resetHead = false) => {
    playerRef.current?.stop();
    setIsPlaying(false);
    if (resetHead) setPlayhead(0);
  }, []);

  const pianoNotes = useMemo(() => {
    if (!result) return [];
    return result.notes.filter((n) => n.midi >= 21 && n.midi <= 108);
  }, [result]);

  const { rightCount, leftCount, filteredNotes } = useMemo(() => {
    let r = 0;
    let l = 0;
    for (const n of pianoNotes) {
      if (n.midi >= splitMidi) r++;
      else l++;
    }
    const filtered =
      handFilter === "both"
        ? pianoNotes
        : handFilter === "right"
          ? pianoNotes.filter((n) => n.midi >= splitMidi)
          : pianoNotes.filter((n) => n.midi < splitMidi);
    return { rightCount: r, leftCount: l, filteredNotes: filtered };
  }, [pianoNotes, splitMidi, handFilter]);

  const startPlaybackFrom = useCallback(
    async (offsetSec: number, rateOverride?: number) => {
      if (!result || !playerRef.current) return;
      const notesToPlay = filteredNotes.length > 0 ? filteredNotes : pianoNotes;
      if (notesToPlay.length === 0) return;
      const clamped = Math.max(0, Math.min(result.durationSec - 0.1, offsetSec));
      setPlayhead(clamped);
      setIsPlaying(true);
      trackEvent("midi_preview_play", { page: "piano-to-midi" });
      await playerRef.current.play(
        notesToPlay,
        result.durationSec,
        0.85,
        (sec) => setPlayhead(sec),
        () => {
          setIsPlaying(false);
          setPlayhead(0);
        },
        { startOffsetSec: clamped, playbackRate: rateOverride ?? playbackRate }
      );
    },
    [result, filteredNotes, pianoNotes, playbackRate]
  );

  const handleFile = useCallback(
    async (file: File) => {
      stopPlayback(true);
      setErrorMsg(null);
      setPhase("idle");
      setProgressPct(null);

      trackEvent("upload_started", { page: "piano-to-midi" });
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!SUPPORTED_EXTS.has(ext) && !file.type.startsWith("audio/")) {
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
        setSelectedFile(file);
        setAudioUrl(URL.createObjectURL(file));
        setAudioBuffer(decoded);
        setWaveform(extractWaveformPeaks(decoded, 76));
        setTrimStart(0);
        setTrimEnd(Number(decoded.duration.toFixed(1)));
        setInputMode("upload");
        trackEvent("upload_success", { page: "piano-to-midi", format: ext || "audio" });
      } catch {
        setErrorMsg("Unable to decode this audio file in your browser.");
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
        const ts = new Date().toISOString().slice(11, 19).replace(/:/g, "-");
        await handleFile(new File([blob], `piano-mic-${ts}.webm`, { type: blob.type }));
      };

      recorder.start();
      setRecordSec(0);
      setIsRecording(true);
      recordTimerRef.current = setInterval(() => setRecordSec((s) => s + 1), 1000);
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
    stopPlayback(true);
    setErrorMsg(null);
    trackEvent("conversion_started", { page: "piano-to-midi" });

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
      setHandFilter("both");
      trackEvent("conversion_success", { page: "piano-to-midi" });
    } catch (err) {
      setPhase("failed");
      setProgressPct(null);
      trackEvent("conversion_failed", { page: "piano-to-midi" });
      const msg = err instanceof Error ? err.message : "";
      setErrorMsg(
        msg === "NO_NOTES_DETECTED"
          ? "No clear piano notes detected. Try Detailed quality or trim to a cleaner solo section."
          : "Conversion stopped. Try trimming to a shorter clip and retry."
      );
    }
  };

  const handleLoadSample = async () => {
    stopPlayback(true);
    setErrorMsg(null);
    trackEvent("example_click", { page: "piano-to-midi", location: "workbench" });
    const sample = await createSamplePianoResult();
    setResult(sample);
    setHandFilter("both");
    setSplitMidi(60);
  };

  const handleDownloadDualMidi = async () => {
    if (!result) return;
    const bytes = await buildDualHandMidiBytes(pianoNotes, splitMidi, result.bpm ?? 120);
    const copy = new Uint8Array(bytes.length);
    copy.set(bytes);
    const blob = new Blob([copy], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = result.fileName.replace(/\.[^/.]+$/, "") || "piano";
    a.href = url;
    a.download = `${base}-2track-synthesia.mid`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: "piano-to-midi" });
  };

  const handleDownloadSingleMidi = () => {
    if (!result) return;
    const copy = new Uint8Array(result.midiBytes.length);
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
    trackEvent("midi_download", { page: "piano-to-midi" });
  };

  const handleTogglePlay = async () => {
    if (!result) return;
    if (isPlaying) {
      stopPlayback(false);
      return;
    }
    const startAt = playhead >= result.durationSec - 0.15 ? 0 : playhead;
    await startPlaybackFrom(startAt);
  };

  const isBusy =
    phase === "processing_audio" ||
    phase === "loading_model" ||
    phase === "converting_notes" ||
    phase === "generating_midi";

  return (
    <div id="workbench" className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left Studio Panel: Input + Trim + Piano Settings */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-studio-border bg-studio p-5 text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)] lg:col-span-5">
        <div className="flex flex-col gap-4">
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

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={isBusy}
              onClick={() => setInputMode("upload")}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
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
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                inputMode === "record"
                  ? "border-accent/60 bg-accent/15 text-studio-text"
                  : "border-studio-border bg-studio-panel text-studio-muted hover:text-studio-text"
              }`}
            >
              <span>●</span> {wbUi.recordMic}
            </button>
          </div>

          {inputMode === "record" ? (
            <div className="flex min-h-[210px] flex-col items-center justify-center rounded-2xl border border-dashed border-studio-border bg-studio-panel/50 px-4 py-8 text-center">
              <p className="mb-4 text-xs text-studio-muted">{wbUi.recordPrompt}</p>
              {isRecording ? (
                <div className="flex flex-col items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-red-300">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                    {wbUi.recordingPrefix} {formatTime(recordSec)}
                  </span>
                  <button
                    type="button"
                    onClick={handleStopRecording}
                    className="rounded-xl bg-red-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    {wbUi.stopRecording}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleStartRecording}
                  className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover"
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
              className={`flex min-h-[210px] flex-col items-center justify-center rounded-2xl border border-dashed px-4 py-8 text-center transition-colors ${
                dragActive
                  ? "border-accent bg-accent/10"
                  : "border-studio-border bg-studio-panel/40 hover:border-studio-muted"
              }`}
            >
              <p className="mb-3 text-sm font-semibold text-studio-text">{pianoUi.dropTitle}</p>
              <div className="mb-4 flex flex-wrap justify-center gap-1.5">
                {FORMAT_BADGES.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded border border-studio-border bg-studio-panel px-2 py-0.5 font-mono text-[10px] text-studio-muted"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl border border-studio-border bg-studio-panel px-4 py-2 text-xs font-semibold text-studio-text transition-colors hover:border-accent"
              >
                {wbUi.chooseAudioFile}
              </button>
            </div>
          ) : (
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
              onRemove={() => {
                stopPlayback(true);
                setSelectedFile(null);
                setAudioBuffer(null);
                setWaveform([]);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
            />
          )}

          {/* Quality & Hand Split Settings */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-studio-border bg-studio-panel px-3.5 py-2.5">
              <span className="text-xs font-medium text-studio-muted">{wbUi.qualityLabel}</span>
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

            <div className="flex items-center justify-between gap-2 rounded-xl border border-studio-border bg-studio-panel px-3.5 py-2.5">
              <span className="text-xs font-medium text-studio-muted">
                {pianoUi.splitPointLabel}
              </span>
              <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                {SPLIT_POINTS.map((sp) => (
                  <button
                    key={sp.midi}
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setSplitMidi(sp.midi);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      splitMidi === sp.midi
                        ? "bg-sky-500 text-white"
                        : "text-studio-muted hover:text-studio-text"
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isBusy && (
            <div className="rounded-xl border border-studio-border bg-studio-panel px-3.5 py-2.5">
              <div className="mb-1 flex items-center justify-between text-xs text-studio-muted">
                <span>{wbUi.phases[phase]}</span>
                {progressPct !== null && (
                  <span className="font-mono text-studio-text">{progressPct}%</span>
                )}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-studio">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${progressPct ?? 18}%` }}
                />
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
            >
              {errorMsg}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <button
            type="button"
            disabled={!audioBuffer || isBusy}
            onClick={handleConvert}
            className="w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isBusy ? wbUi.phases[phase] : pianoUi.convertCta}
          </button>
          <p className="text-center font-mono text-[11px] text-studio-muted">
            {wbUi.localFootnote}
          </p>
        </div>
      </div>

      {/* Right Studio Panel: Dual-Color Piano Roll + Hand Solo + 2-Track Export */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-studio-border bg-studio p-5 text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)] lg:col-span-7">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-studio-border pb-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{result ? result.fileName : pianoUi.statusReady}</span>
          </div>

          {result && (
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-studio-text">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#D94E1F]" />
                {pianoUi.rightHand}: {rightCount}
              </span>
              <span className="inline-flex items-center gap-1.5 text-studio-text">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#38BDF8]" />
                {pianoUi.leftHand}: {leftCount}
              </span>
            </div>
          )}
        </div>

        {!result ? (
          <div className="flex flex-1 flex-col items-center justify-center py-14 text-center">
            <p className="mb-1.5 text-base font-semibold text-studio-text">
              {wbUi.noConversionsTitle}
            </p>
            <p className="mb-5 max-w-[38ch] text-xs text-studio-muted">
              {wbUi.noConversionsDesc}
            </p>
            <button
              type="button"
              onClick={handleLoadSample}
              className="rounded-xl border border-studio-border bg-studio-panel px-4 py-2.5 text-xs font-semibold text-studio-text transition-colors hover:border-accent"
            >
              {wbUi.trySampleMidi}
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-4">
            {/* Dual-Hand Color-Coded Piano Roll */}
            <PianoRoll
              notes={filteredNotes.length > 0 ? filteredNotes : pianoNotes}
              durationSec={result.durationSec}
              currentTimeSec={playhead}
              splitMidi={splitMidi}
            />

            {/* Practice Controls: Hand Filter + Speed */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-studio-border bg-studio-panel px-3.5 py-2.5">
              <div className="inline-flex items-center gap-2">
                <span className="text-[11px] text-studio-muted">{pianoUi.handPreviewLabel}</span>
                <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                  {(
                    [
                      { id: "both", label: pianoUi.bothHands },
                      { id: "right", label: pianoUi.rightHand },
                      { id: "left", label: pianoUi.leftHand },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        stopPlayback(false);
                        setHandFilter(item.id);
                      }}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        handFilter === item.id
                          ? item.id === "left"
                            ? "bg-sky-500 text-white"
                            : "bg-accent text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => {
                        setPlaybackRate(rate);
                        if (isPlaying) void startPlaybackFrom(playhead, rate);
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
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
            </div>

            {/* Playback Bar + Dual/Single Track Export */}
            <div className="flex flex-col gap-3 rounded-xl border border-studio-border bg-studio-panel p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause piano MIDI" : "Play piano MIDI"}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover"
                >
                  {isPlaying ? "❚❚" : "▶"}
                </button>
                <div className="flex flex-1 flex-col gap-1">
                  <input
                    type="range"
                    min={0}
                    max={Math.max(0.1, result.durationSec)}
                    step={0.05}
                    value={Math.min(playhead, result.durationSec)}
                    onChange={(e) => void startPlaybackFrom(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-accent"
                    aria-label="Seek piano MIDI playback"
                  />
                  <span className="font-mono text-[11px] text-studio-muted">
                    {formatTime(playhead)} / {formatTime(result.durationSec)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleDownloadDualMidi()}
                  className="rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  {pianoUi.downloadDualMid}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSingleMidi}
                  className="rounded-xl border border-studio-border bg-studio px-3 py-2.5 text-xs font-semibold text-studio-text transition-colors hover:border-accent"
                >
                  {pianoUi.downloadSingleMid}
                </button>
              </div>
            </div>
          </div>
        )}

        <p className="text-[11px] text-studio-muted">{wbUi.aiDisclaimer}</p>
      </div>
    </div>
  );
}
