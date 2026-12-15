"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  buildCleanMelodyMidiBytes,
  cleanVocalNotes,
  createSampleVocalMelodyResult,
  decodeAudioFile,
  extractWaveformPeaks,
  formatTime,
  QUALITY_PRESETS,
  transcribeAudioSegment,
  VOCAL_RANGE_BOUNDS,
  type ConversionPhase,
  type ConversionResult,
  type TranscriptionQuality,
  type VocalRangePreset,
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
const SPEED_OPTIONS = [0.5, 0.75, 1] as const;
const BREATH_OPTIONS = [
  { sec: 0, label: "" },
  { sec: 0.08, label: "80ms" },
  { sec: 0.14, label: "140ms" },
] as const;

const VOCAL_LABELS: Record<
  Locale,
  {
    statusReady: string;
    vocalRangeLabel: string;
    rangeAll: string;
    rangeMale: string;
    rangeFemale: string;
    convertCta: string;
    dropTitle: string;
    monophonicLabel: string;
    breathFilterLabel: string;
    transposeLabel: string;
    cleanedSuffix: string;
    downloadMelodyMid: string;
    trySampleVocal: string;
  }
> = {
  en: {
    statusReady: "LOCAL VOCAL-TO-MIDI ENGINE (MONOPHONIC) · READY",
    vocalRangeLabel: "Vocal Range",
    rangeAll: "All",
    rangeMale: "Male",
    rangeFemale: "Female",
    convertCta: "Convert Vocal to MIDI",
    dropTitle: "Drop singing, humming, or M4A Voice Memo here",
    monophonicLabel: "Monophonic",
    breathFilterLabel: "Breath Filter",
    transposeLabel: "Transpose",
    cleanedSuffix: "ghost notes removed",
    downloadMelodyMid: "Download Vocal .mid",
    trySampleVocal: "Try sample vocal melody",
  },
  zh: {
    statusReady: "本地人声/哼唱转 MIDI 引擎（单音净化）· 已就绪",
    vocalRangeLabel: "人声音域",
    rangeAll: "全人声",
    rangeMale: "男声",
    rangeFemale: "女声",
    convertCta: "转换人声为 MIDI",
    dropTitle: "拖入清唱、哼唱或手机 M4A 语音备忘录",
    monophonicLabel: "单音锁定",
    breathFilterLabel: "气息过滤",
    transposeLabel: "移调",
    cleanedSuffix: "个杂音符已清理",
    downloadMelodyMid: "下载人声旋律 .mid",
    trySampleVocal: "试听示例人声旋律",
  },
  "zh-TW": {
    statusReady: "本機人聲/哼唱轉 MIDI 引擎（單音淨化）· 已就緒",
    vocalRangeLabel: "人聲音域",
    rangeAll: "全人聲",
    rangeMale: "男聲",
    rangeFemale: "女聲",
    convertCta: "將人聲轉為 MIDI",
    dropTitle: "拖曳清唱、哼唱或手機 M4A 語音備忘錄至此",
    monophonicLabel: "單音鎖定",
    breathFilterLabel: "氣息過濾",
    transposeLabel: "移調",
    cleanedSuffix: "個雜音符已清除",
    downloadMelodyMid: "下載人聲旋律 .mid",
    trySampleVocal: "試聽範例人聲旋律",
  },
  fr: {
    statusReady: "MOTEUR VOIX VERS MIDI (MONOPHONIQUE) · PRÊT",
    vocalRangeLabel: "Tessiture",
    rangeAll: "Tout",
    rangeMale: "Homme",
    rangeFemale: "Femme",
    convertCta: "Convertir la voix en MIDI",
    dropTitle: "Déposez un chant, fredonnement ou mémo vocal M4A",
    monophonicLabel: "Monophonique",
    breathFilterLabel: "Souffles",
    transposeLabel: "Transposer",
    cleanedSuffix: "notes parasites retirées",
    downloadMelodyMid: "Télécharger .mid vocal",
    trySampleVocal: "Essayer une mélodie vocale",
  },
  de: {
    statusReady: "LOKALE GESANG-ZU-MIDI-ENGINE (MONOPHON) · BEREIT",
    vocalRangeLabel: "Stimmumfang",
    rangeAll: "Alle",
    rangeMale: "Mann",
    rangeFemale: "Frau",
    convertCta: "Gesang in MIDI umwandeln",
    dropTitle: "Gesang, Summen oder M4A-Sprachmemo hier ablegen",
    monophonicLabel: "Monophon",
    breathFilterLabel: "Atemfilter",
    transposeLabel: "Transponieren",
    cleanedSuffix: "Störnoten entfernt",
    downloadMelodyMid: "Gesangs-.mid laden",
    trySampleVocal: "Beispiel-Gesangsmelodie testen",
  },
  es: {
    statusReady: "MOTOR VOZ A MIDI (MONOFÓNICO) · LISTO",
    vocalRangeLabel: "Rango vocal",
    rangeAll: "Todos",
    rangeMale: "Hombre",
    rangeFemale: "Mujer",
    convertCta: "Convertir voz a MIDI",
    dropTitle: "Suelta canto, tarareo o nota de voz M4A aquí",
    monophonicLabel: "Monofónico",
    breathFilterLabel: "Filtro aire",
    transposeLabel: "Transponer",
    cleanedSuffix: "notas parásitas filtradas",
    downloadMelodyMid: "Descargar .mid vocal",
    trySampleVocal: "Probar melodía vocal de ejemplo",
  },
  ja: {
    statusReady: "ローカルボーカル→MIDI エンジン（単音モード）· 準備完了",
    vocalRangeLabel: "声域フィルター",
    rangeAll: "すべて",
    rangeMale: "男性",
    rangeFemale: "女性",
    convertCta: "ボーカルを MIDI に変換",
    dropTitle: "歌声・鼻歌・M4A ボイスメモをここにドロップ",
    monophonicLabel: "単音ロック",
    breathFilterLabel: "息ノイズ除去",
    transposeLabel: "移調",
    cleanedSuffix: "個のノイズ音符を除去",
    downloadMelodyMid: "ボーカル .mid を保存",
    trySampleVocal: "サンプルボーカルを試す",
  },
  ko: {
    statusReady: "로컬 보컬→MIDI 엔진(단음 모드) · 준비 완료",
    vocalRangeLabel: "음역대",
    rangeAll: "전체",
    rangeMale: "남성",
    rangeFemale: "여성",
    convertCta: "보컬을 MIDI로 변환",
    dropTitle: "노래, 흥얼거림 또는 M4A 음성 메모를 여기에 놓으세요",
    monophonicLabel: "단음 고정",
    breathFilterLabel: "숨소리 제거",
    transposeLabel: "조옮김",
    cleanedSuffix: "개 잡음표 제거됨",
    downloadMelodyMid: "보컬 멜로디 .mid 저장",
    trySampleVocal: "샘플 보컬 멜로디 듣기",
  },
  pt: {
    statusReady: "MOTOR VOZ PARA MIDI (MONOFÔNICO) · PRONTO",
    vocalRangeLabel: "Alcance vocal",
    rangeAll: "Todos",
    rangeMale: "Masculino",
    rangeFemale: "Feminino",
    convertCta: "Converter voz em MIDI",
    dropTitle: "Solte canto, cantarolar ou áudio M4A do celular aqui",
    monophonicLabel: "Monofônico",
    breathFilterLabel: "Respiração",
    transposeLabel: "Transpor",
    cleanedSuffix: "notas fantasmas removidas",
    downloadMelodyMid: "Baixar .mid vocal",
    trySampleVocal: "Testar melodia vocal de exemplo",
  },
  ru: {
    statusReady: "ЛОКАЛЬНЫЙ ВОКАЛ В MIDI (МОНОФОНИЯ) · ГОТОВ",
    vocalRangeLabel: "Диапазон",
    rangeAll: "Любой",
    rangeMale: "Мужской",
    rangeFemale: "Женский",
    convertCta: "Перевести вокал в MIDI",
    dropTitle: "Перетащите вокал, напев или диктофонную запись M4A",
    monophonicLabel: "Монофония",
    breathFilterLabel: "Шум дыхания",
    transposeLabel: "Транспонировать",
    cleanedSuffix: "лишних нот очищено",
    downloadMelodyMid: "Скачать вокал .mid",
    trySampleVocal: "Попробовать пример вокала",
  },
  it: {
    statusReady: "MOTORE VOCE IN MIDI (MONOFONICO) · PRONTO",
    vocalRangeLabel: "Estensione",
    rangeAll: "Tutte",
    rangeMale: "Uomo",
    rangeFemale: "Donna",
    convertCta: "Converti voce in MIDI",
    dropTitle: "Trascina qui canto, melodia canticchiata o memo vocale M4A",
    monophonicLabel: "Monofonico",
    breathFilterLabel: "Respiri",
    transposeLabel: "Trasponi",
    cleanedSuffix: "note spurie rimosse",
    downloadMelodyMid: "Scarica .mid vocale",
    trySampleVocal: "Prova melodia vocale di esempio",
  },
  id: {
    statusReady: "MESIN VOKAL KE MIDI (MONOFONIK) · SIAP",
    vocalRangeLabel: "Rentang Vokal",
    rangeAll: "Semua",
    rangeMale: "Pria",
    rangeFemale: "Wanita",
    convertCta: "Ubah Vokal ke MIDI",
    dropTitle: "Letakkan rekaman vokal, senandung, atau memo suara M4A di sini",
    monophonicLabel: "Monofonik",
    breathFilterLabel: "Filter Napas",
    transposeLabel: "Transpos",
    cleanedSuffix: "not liar dibersihkan",
    downloadMelodyMid: "Unduh .mid Vokal",
    trySampleVocal: "Coba contoh melodi vokal",
  },
  vi: {
    statusReady: "BỘ CHUYỂN GIỌNG HÁT SANG MIDI (ĐƠN ÂM) · SẴN SÀNG",
    vocalRangeLabel: "Quãng giọng",
    rangeAll: "Tất cả",
    rangeMale: "Nam",
    rangeFemale: "Nữ",
    convertCta: "Chuyển giọng hát sang MIDI",
    dropTitle: "Thả bản thu hát, ngân nga hoặc ghi âm M4A vào đây",
    monophonicLabel: "Khóa đơn âm",
    breathFilterLabel: "Lọc hơi thở",
    transposeLabel: "Dịch tông",
    cleanedSuffix: "nốt nhiễu đã lọc",
    downloadMelodyMid: "Tải .mid giai điệu",
    trySampleVocal: "Thử giai điệu giọng hát mẫu",
  },
  th: {
    statusReady: "เอนจินแปลงเสียงร้องเป็น MIDI (โน้ตเดี่ยว) · พร้อมใช้งาน",
    vocalRangeLabel: "ช่วงเสียงร้อง",
    rangeAll: "ทั้งหมด",
    rangeMale: "ชาย",
    rangeFemale: "หญิง",
    convertCta: "แปลงเสียงร้องเป็น MIDI",
    dropTitle: "วางไฟล์เสียงร้อง เสียงฮัม หรือไฟล์บันทึกเสียง M4A ที่นี่",
    monophonicLabel: "ล็อกโน้ตเดี่ยว",
    breathFilterLabel: "ตัดเสียงหายใจ",
    transposeLabel: "เปลี่ยนคีย์",
    cleanedSuffix: "โน้ตรบกวนถูกกรองออก",
    downloadMelodyMid: "ดาวน์โหลดเมโลดี้ .mid",
    trySampleVocal: "ลองฟังเมโลดี้เสียงร้องตัวอย่าง",
  },
  tr: {
    statusReady: "YEREL VOKAL-MIDI MOTORU (MONOFONİK) · HAZIR",
    vocalRangeLabel: "Vokal Aralığı",
    rangeAll: "Tümü",
    rangeMale: "Erkek",
    rangeFemale: "Kadın",
    convertCta: "Vokali MIDI'ye Dönüştür",
    dropTitle: "Şarkı söyleme, mırıldanma veya M4A sesli notunuzu buraya bırakın",
    monophonicLabel: "Monofonik",
    breathFilterLabel: "Nefes Filtresi",
    transposeLabel: "Transpoze",
    cleanedSuffix: "parazit nota temizlendi",
    downloadMelodyMid: "Vokal .mid İndir",
    trySampleVocal: "Örnek vokal melodisini dene",
  },
};

export function VocalToMidiWorkbench() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const wbUi = ui.workbench;
  const vocalUi = VOCAL_LABELS[locale];

  const [inputMode, setInputMode] = useState<"upload" | "record">("record");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [waveform, setWaveform] = useState<number[]>([]);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);
  const [quality, setQuality] = useState<TranscriptionQuality>("clean");
  const [rangePreset, setRangePreset] = useState<VocalRangePreset>("all");

  // Live vocal cleanup settings (0ms, no AI re-run)
  const [monophonic, setMonophonic] = useState(true);
  const [minDurationSec, setMinDurationSec] = useState<number>(0.08);
  const [transposeSemitones, setTransposeSemitones] = useState<number>(0);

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

  const cleanedNotes = useMemo(() => {
    if (!result) return [];
    const cleaned = cleanVocalNotes(result.notes, {
      rangePreset,
      monophonic,
      minDurationSec,
      transposeSemitones,
    });
    return cleaned.length > 0 ? cleaned : result.notes;
  }, [result, rangePreset, monophonic, minDurationSec, transposeSemitones]);

  const removedCount = result ? Math.max(0, result.notes.length - cleanedNotes.length) : 0;

  const startPlaybackFrom = useCallback(
    async (offsetSec: number, rateOverride?: number) => {
      if (!result || !playerRef.current || cleanedNotes.length === 0) return;
      const clamped = Math.max(0, Math.min(result.durationSec - 0.1, offsetSec));
      setPlayhead(clamped);
      setIsPlaying(true);
      trackEvent("midi_preview_play", { page: "vocal-to-midi" });
      await playerRef.current.play(
        cleanedNotes,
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
    [result, cleanedNotes, playbackRate]
  );

  const handleFile = useCallback(
    async (file: File) => {
      stopPlayback(true);
      setErrorMsg(null);
      setPhase("idle");
      setProgressPct(null);

      trackEvent("upload_started", { page: "vocal-to-midi" });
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
        trackEvent("upload_success", { page: "vocal-to-midi", format: ext || "audio" });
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
        await handleFile(new File([blob], `vocal-hum-${ts}.webm`, { type: blob.type }));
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
    trackEvent("conversion_started", { page: "vocal-to-midi" });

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
      setTransposeSemitones(0);
      trackEvent("conversion_success", { page: "vocal-to-midi" });
    } catch (err) {
      setPhase("failed");
      setProgressPct(null);
      trackEvent("conversion_failed", { page: "vocal-to-midi" });
      const msg = err instanceof Error ? err.message : "";
      setErrorMsg(
        msg === "NO_NOTES_DETECTED"
          ? "No clear vocal notes detected. Try Balanced quality or record closer to the microphone."
          : "Conversion stopped. Try trimming to a shorter vocal phrase and retry."
      );
    }
  };

  const handleLoadSample = async () => {
    stopPlayback(true);
    setErrorMsg(null);
    trackEvent("example_click", { page: "vocal-to-midi", location: "workbench" });
    const sample = await createSampleVocalMelodyResult();
    setResult(sample);
    setRangePreset("all");
    setMonophonic(true);
    setMinDurationSec(0.08);
    setTransposeSemitones(0);
  };

  const handleDownloadVocalMidi = async () => {
    if (!result) return;
    const bytes = await buildCleanMelodyMidiBytes(cleanedNotes, result.bpm ?? 120, "Vocal Melody");
    const copy = new Uint8Array(bytes.length);
    copy.set(bytes);
    const blob = new Blob([copy], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = result.fileName.replace(/\.[^/.]+$/, "") || "vocal-melody";
    a.href = url;
    a.download = `${base}-vocal.mid`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: "vocal-to-midi" });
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
      {/* Left Studio Panel: Mic-First + Upload + Vocal Range */}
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
              onClick={() => setInputMode("record")}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                inputMode === "record"
                  ? "border-accent/60 bg-accent/15 text-studio-text"
                  : "border-studio-border bg-studio-panel text-studio-muted hover:text-studio-text"
              }`}
            >
              <span>●</span> {wbUi.recordMic}
            </button>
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
          </div>

          {inputMode === "record" && !audioBuffer ? (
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
              <p className="mb-3 text-sm font-semibold text-studio-text">{vocalUi.dropTitle}</p>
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

          {/* Vocal Range & Quality Settings */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-studio-border bg-studio-panel px-3.5 py-2.5">
              <span className="text-xs font-medium text-studio-muted">
                {vocalUi.vocalRangeLabel}
              </span>
              <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5">
                {(
                  [
                    { id: "all", label: vocalUi.rangeAll },
                    { id: "male", label: vocalUi.rangeMale },
                    { id: "female", label: vocalUi.rangeFemale },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setRangePreset(item.id);
                    }}
                    title={VOCAL_RANGE_BOUNDS[item.id].label}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      rangePreset === item.id
                        ? "bg-accent text-white"
                        : "text-studio-muted hover:text-studio-text"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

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
            {isBusy ? wbUi.phases[phase] : vocalUi.convertCta}
          </button>
          <p className="text-center font-mono text-[11px] text-studio-muted">
            {wbUi.localFootnote}
          </p>
        </div>
      </div>

      {/* Right Studio Panel: Live Vocal Cleanup + Piano Roll + Export */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-studio-border bg-studio p-5 text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)] lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-studio-border pb-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{result ? result.fileName : vocalUi.statusReady}</span>
          </div>

          {result && removedCount > 0 && (
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
              ✓ {removedCount} {vocalUi.cleanedSuffix}
            </span>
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
              {vocalUi.trySampleVocal}
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-4">
            {/* Live Vocal Cleanup Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-studio-border bg-studio-panel px-3.5 py-2.5">
              {/* Monophonic Lock */}
              <button
                type="button"
                onClick={() => {
                  stopPlayback(false);
                  setMonophonic((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  monophonic
                    ? "border-accent bg-accent/20 text-studio-text"
                    : "border-studio-border bg-studio text-studio-muted hover:text-studio-text"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${monophonic ? "bg-accent" : "bg-studio-muted"}`}
                />
                {vocalUi.monophonicLabel}
              </button>

              {/* Breath Filter */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[11px] text-studio-muted">{vocalUi.breathFilterLabel}</span>
                <div className="inline-flex rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                  {BREATH_OPTIONS.map((opt) => (
                    <button
                      key={opt.sec}
                      type="button"
                      onClick={() => {
                        stopPlayback(false);
                        setMinDurationSec(opt.sec);
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                        minDurationSec === opt.sec
                          ? "bg-accent text-white"
                          : "text-studio-muted hover:text-studio-text"
                      }`}
                    >
                      {opt.sec === 0 ? ui.analysis.offLabel : opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transpose ±12 */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[11px] text-studio-muted">{vocalUi.transposeLabel}</span>
                <div className="inline-flex items-center rounded-lg border border-studio-border bg-studio p-0.5 font-mono">
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setTransposeSemitones((v) => Math.max(-12, v - 1));
                    }}
                    className="h-6 w-6 rounded text-xs text-studio-text hover:bg-studio-panel"
                    aria-label="Transpose down"
                  >
                    −
                  </button>
                  <span className="min-w-[34px] text-center text-[11px] text-studio-text">
                    {transposeSemitones > 0 ? `+${transposeSemitones}` : transposeSemitones}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback(false);
                      setTransposeSemitones((v) => Math.min(12, v + 1));
                    }}
                    className="h-6 w-6 rounded text-xs text-studio-text hover:bg-studio-panel"
                    aria-label="Transpose up"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Monophonic Piano Roll */}
            <PianoRoll
              notes={cleanedNotes}
              durationSec={result.durationSec}
              currentTimeSec={playhead}
            />

            {/* Playback + Export Bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-studio-border bg-studio-panel p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause vocal MIDI" : "Play vocal MIDI"}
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
                    aria-label="Seek vocal MIDI playback"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-studio-muted">
                      {formatTime(playhead)} / {formatTime(result.durationSec)}
                    </span>
                    <div className="inline-flex rounded border border-studio-border bg-studio p-0.5 font-mono">
                      {SPEED_OPTIONS.map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => {
                            setPlaybackRate(rate);
                            if (isPlaying) void startPlaybackFrom(playhead, rate);
                          }}
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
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
              </div>

              <button
                type="button"
                onClick={() => void handleDownloadVocalMidi()}
                className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                {vocalUi.downloadMelodyMid}
              </button>
            </div>
          </div>
        )}

        <p className="text-[11px] text-studio-muted">{wbUi.aiDisclaimer}</p>
      </div>
    </div>
  );
}
