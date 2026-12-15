"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALE_META,
  LOCALES,
  localePath,
  stripLocalePrefix,
  type Locale,
} from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleContext";
import { getChromeUiCopy } from "@/i18n/chrome-ui";

interface NavTool {
  href: string;
  label: Record<Locale, string>;
  desc: Record<Locale, string>;
}

const DIRECT_NAV_TOOLS: NavTool[] = [
  {
    href: "/",
    label: { en: "MP3 to MIDI", zh: "MP3 转 MIDI", "zh-TW": "MP3 轉 MIDI", fr: "MP3 en MIDI", de: "MP3 zu MIDI", es: "MP3 a MIDI", ja: "MP3→MIDI", ko: "MP3→MIDI", pt: "MP3 para MIDI", ru: "MP3 в MIDI", it: "MP3 in MIDI", id: "MP3 ke MIDI", vi: "MP3 sang MIDI", th: "MP3→MIDI", tr: "MP3→MIDI" },
    desc: {
      en: "Convert MP3 to .mid locally",
      zh: "浏览器本地 MP3 转 .mid",
      "zh-TW": "瀏覽器本機 MP3 轉 .mid",
      fr: "Convertir MP3 en .mid en local",
      de: "MP3 lokal in .mid umwandeln",
      es: "Convertir MP3 a .mid en local",
      ja: "MP3 をローカルで .mid に変換",
      ko: "MP3를 브라우저에서 로컬로 .mid 변환",
      pt: "Converter MP3 em .mid localmente",
      ru: "Конвертация MP3 в .mid локально",
      it: "Converti MP3 in .mid localmente",
      id: "Ubah MP3 ke .mid lokal di browser",
      vi: "Chuyển MP3 sang .mid tại trình duyệt",
      th: "แปลง MP3 เป็น .mid บนเบราว์เซอร์",
      tr: "MP3'ü tarayıcıda yerel .mid'e çevir",
    },
  },
  {
    href: "/midi-to-mp3",
    label: { en: "MIDI to MP3", zh: "MIDI 转 MP3", "zh-TW": "MIDI 轉 MP3", fr: "MIDI en MP3", de: "MIDI zu MP3", es: "MIDI a MP3", ja: "MIDI→MP3", ko: "MIDI→MP3", pt: "MIDI para MP3", ru: "MIDI в MP3", it: "MIDI in MP3", id: "MIDI ke MP3", vi: "MIDI sang MP3", th: "MIDI→MP3", tr: "MIDI→MP3" },
    desc: {
      en: "Synthesize .mid to MP3/WAV",
      zh: "本地合成 MP3 与无损 WAV",
      "zh-TW": "本機合成 MP3 與無損 WAV",
      fr: "Synthétiser .mid en MP3/WAV",
      de: ".mid lokal in MP3/WAV rendern",
      es: "Sintetizar .mid a MP3 y WAV",
      ja: ".mid を MP3・無劣化 WAV に変換",
      ko: ".mid를 MP3 및 무손실 WAV로 합성",
      pt: "Sintetizar .mid em MP3 e WAV",
      ru: "Синтез .mid в MP3 и WAV без потерь",
      it: "Sintetizza .mid in MP3 e WAV",
      id: "Sintesis .mid ke MP3 & WAV lokal",
      vi: "Xuất .mid sang MP3 & WAV cục bộ",
      th: "แปลง .mid เป็น MP3 และ WAV ในเครื่อง",
      tr: ".mid dosyasını yerel MP3 ve WAV'a çevir",
    },
  },
  {
    href: "/midi-to-sheet-music",
    label: { en: "Sheet Music", zh: "五线谱", "zh-TW": "五線譜", fr: "Partitions", de: "Noten", es: "Partituras", ja: "楽譜変換", ko: "악보 변환", pt: "Partituras", ru: "Ноты", it: "Spartiti", id: "Partitur", vi: "Bản nhạc", th: "โน้ตเพลง", tr: "Nota" },
    desc: {
      en: "Grand staff & MusicXML",
      zh: "大谱表预览、打印与 MusicXML",
      "zh-TW": "互動大譜表、PDF 列印與 MusicXML",
      fr: "Partition piano, PDF et MusicXML",
      de: "Klaviernoten, PDF & MusicXML",
      es: "Partitura piano, PDF y MusicXML",
      ja: "大譜表表示・PDF 印刷・MusicXML",
      ko: "대보표 미리보기, PDF 인쇄 및 MusicXML",
      pt: "Partitura piano, PDF e MusicXML",
      ru: "Живые ноты, PDF, SVG и MusicXML",
      it: "Spartito live, PDF, SVG e MusicXML",
      id: "Partitur live, PDF, SVG & MusicXML",
      vi: "Bản nhạc tương tác, PDF, SVG & MusicXML",
      th: "โน้ตเปียโนสด, PDF, SVG & MusicXML",
      tr: "Canlı piyano notası, PDF, SVG ve MusicXML",
    },
  },
  {
    href: "/bpm-finder",
    label: { en: "BPM Finder", zh: "BPM 测速", "zh-TW": "BPM 測速", fr: "BPM", de: "BPM", es: "BPM", ja: "BPM測定", ko: "BPM 측정", pt: "BPM", ru: "BPM", it: "BPM", id: "BPM", vi: "BPM", th: "วัด BPM", tr: "BPM" },
    desc: {
      en: "Estimate song tempo",
      zh: "本地测算歌曲速度与节拍",
      "zh-TW": "本機測算歌曲速度與節拍器",
      fr: "Mesurer le tempo et métronome",
      de: "Song-Tempo & Metronom messen",
      es: "Medir tempo y metrónomo",
      ja: "テンポ測定＆メトロノーム確認",
      ko: "곡 템포(BPM) 측정 및 메트로놈 확인",
      pt: "Medir andamento e metrônomo",
      ru: "Темп песни, метроном и Tap Tempo",
      it: "Tempo, metronomo e Tap Tempo",
      id: "Cek tempo, metronom & Tap Tempo",
      vi: "Đo nhịp độ, metronome & Tap Tempo",
      th: "วัดจังหวะ เมโทรนอม และ Tap Tempo",
      tr: "Tempo, metronom ve Tap Tempo ölçümü",
    },
  },
  {
    href: "/chord-detector",
    label: { en: "Chord Detector", zh: "和弦检测", "zh-TW": "和弦偵測", fr: "Accords", de: "Akkorde", es: "Acordes", ja: "コード検出", ko: "코드 찾기", pt: "Acordes", ru: "Аккорды", it: "Accordi", id: "Chord", vi: "Hợp âm", th: "แกะคอร์ด", tr: "Akorlar" },
    desc: {
      en: "Detect chord timeline",
      zh: "实时扒和弦、钢琴键位与导出",
      "zh-TW": "即時抓和弦、鋼琴鍵位與匯出 .mid",
      fr: "Grille d'accords, piano et export .mid",
      de: "Akkorde erkennen, Klavier & .mid",
      es: "Acordes en vivo, piano y .mid",
      ja: "コード解析・鍵盤図・.mid 出力",
      ko: "실시간 코드 분석, 피아노 건반 및 .mid 내보내기",
      pt: "Cifras ao vivo, piano e .mid",
      ru: "Аккорды онлайн, пианино и .mid",
      it: "Accordi live, tastiera piano e .mid",
      id: "Chord live, tuts piano & ekspor .mid",
      vi: "Bắt hợp âm trực tiếp, piano & .mid",
      th: "แกะคอร์ดสด ลิ่มเปียโน และส่งออก .mid",
      tr: "Canlı akor, piyano klavyesi ve .mid",
    },
  },
];

const MORE_TOOLS: NavTool[] = [
  {
    href: "/mp3-to-sheet-music",
    label: { en: "MP3 to Sheet Music", zh: "MP3 转五线谱", "zh-TW": "MP3 轉五線譜", fr: "MP3 en partition", de: "MP3 zu Noten", es: "MP3 a partitura", ja: "MP3→楽譜変換", ko: "MP3→악보 변환", pt: "MP3 para Partitura", ru: "MP3 в ноты", it: "MP3 in Spartito", id: "MP3 ke Partitur", vi: "MP3 sang bản nhạc", th: "MP3 เป็นโน้ตเพลง", tr: "MP3'ten Notaya" },
    desc: {
      en: "Transcribe MP3 to PDF & MusicXML",
      zh: "本地 AI 将 MP3 一键转为五线谱 PDF",
      "zh-TW": "本機 AI 將 MP3 一鍵轉為五線譜 PDF",
      fr: "Transcrire MP3 en partition PDF et MusicXML",
      de: "MP3 lokal als Klaviernoten, PDF & MusicXML",
      es: "Convertir MP3 a partitura PDF y MusicXML",
      ja: "MP3 を AI で五線譜 PDF・MusicXML 変換",
      ko: "MP3를 로컬 AI로 피아노 악보 PDF·MusicXML 변환",
      pt: "Transcrever MP3 em partitura PDF e MusicXML",
      ru: "MP3 в фортепианные ноты PDF и MusicXML",
      it: "Trascrivi MP3 in spartito PDF e MusicXML",
      id: "Ubah MP3 ke partitur piano PDF & MusicXML",
      vi: "Chuyển MP3 sang bản nhạc PDF & MusicXML",
      th: "แปลง MP3 เป็นโน้ตเปียโน PDF และ MusicXML",
      tr: "MP3'ü doğrudan piyano notası PDF ve MusicXML'e çevir",
    },
  },
  {
    href: "/piano-to-midi",
    label: { en: "Piano to MIDI", zh: "钢琴转 MIDI", "zh-TW": "鋼琴轉 MIDI", fr: "Piano en MIDI", de: "Klavier zu MIDI", es: "Piano a MIDI", ja: "ピアノ→MIDI", ko: "피아노→MIDI", pt: "Piano para MIDI", ru: "Пианино в MIDI", it: "Piano in MIDI", id: "Piano ke MIDI", vi: "Piano sang MIDI", th: "เปียโนเป็น MIDI", tr: "Piyano→MIDI" },
    desc: {
      en: "2-track left/right hand split (Synthesia)",
      zh: "左右手双轨分色，Synthesia 瀑布流就绪",
      "zh-TW": "左右手雙軌分色，Synthesia 瀑布流就緒",
      fr: "2 pistes main droite/gauche (Synthesia)",
      de: "2-Spur Rechte/Linke Hand (Synthesia)",
      es: "2 pistas mano der./izq. (Synthesia)",
      ja: "右手・左手 2トラック分離 (Synthesia)",
      ko: "오른손·왼손 2트랙 분리 (Synthesia)",
      pt: "2 faixas mão dir./esq. (Synthesia)",
      ru: "2 дорожки правая/левая рука (Synthesia)",
      it: "2 tracce mano destra/sinistra (Synthesia)",
      id: "2 track tangan kanan/kiri (Synthesia)",
      vi: "2 track tách tay phải/trái (Synthesia)",
      th: "แยก 2 แทร็กมือขวา/ซ้าย (Synthesia)",
      tr: "Sağ/sol el 2 kanallı ayrım (Synthesia)",
    },
  },
  {
    href: "/vocal-to-midi",
    label: { en: "Vocal to MIDI", zh: "人声/哼唱转 MIDI", "zh-TW": "人聲/哼唱轉 MIDI", fr: "Voix en MIDI", de: "Gesang zu MIDI", es: "Voz a MIDI", ja: "ボーカル→MIDI", ko: "보컬→MIDI", pt: "Voz para MIDI", ru: "Вокал в MIDI", it: "Voce in MIDI", id: "Vokal ke MIDI", vi: "Giọng hát sang MIDI", th: "เสียงร้องเป็น MIDI", tr: "Vokal→MIDI" },
    desc: {
      en: "Sing or hum to clean monophonic .mid",
      zh: "哼唱/清唱单音净化，过滤气息杂音",
      "zh-TW": "哼唱/清唱單音淨化，過濾氣息雜音",
      fr: "Chanter ou fredonner en .mid monophonique",
      de: "Singen/Summen in sauberes Monophon-.mid",
      es: "Canta o tararea a .mid monofónico limpio",
      ja: "鼻歌・歌声を単音 .mid にノイズ除去変換",
      ko: "노래·흥얼거림 단음 .mid 변환 및 잡음 제거",
      pt: "Cante ou cantarole para .mid monofônico",
      ru: "Вокал и напев в чистый монофонический .mid",
      it: "Canta o canticchia in .mid monofonico pulito",
      id: "Nyanyi atau senandung jadi .mid monofonik",
      vi: "Hát hoặc ngân nga sang .mid đơn âm sạch",
      th: "ฮัมหรือร้องเพลงเป็น .mid โน้ตเดี่ยวสะอาด",
      tr: "Şarkı veya mırıldanmayı monofonik .mid'e çevir",
    },
  },
  {
    href: "/wav-to-midi",
    label: { en: "WAV to MIDI", zh: "WAV 转 MIDI", "zh-TW": "WAV 轉 MIDI", fr: "WAV en MIDI", de: "WAV zu MIDI", es: "WAV a MIDI", ja: "WAV→MIDI", ko: "WAV→MIDI", pt: "WAV para MIDI", ru: "WAV в MIDI", it: "WAV in MIDI", id: "WAV ke MIDI", vi: "WAV sang MIDI", th: "WAV→MIDI", tr: "WAV→MIDI" },
    desc: {
      en: "Uncompressed WAV to .mid",
      zh: "无损 WAV 录音转 MIDI 音符",
      "zh-TW": "無損 WAV 錄音轉 MIDI 音符",
      fr: "WAV sans perte vers .mid",
      de: "Verlustfreies WAV in .mid",
      es: "WAV sin pérdida a .mid",
      ja: "非圧縮 WAV をローカルで .mid 化",
      ko: "무손실 WAV 녹음을 로컬에서 .mid로 변환",
      pt: "WAV sem perda para .mid",
      ru: "Несжатый WAV в .mid локально",
      it: "WAV senza perdita in .mid",
      id: "WAV tanpa kompresi ke .mid",
      vi: "WAV không nén sang .mid cục bộ",
      th: "แปลง WAV ไม่บีบอัดเป็น .mid ในเครื่อง",
      tr: "Kayıpsız WAV'ı yerel .mid'e çevir",
    },
  },
  {
    href: "/m4a-to-midi",
    label: { en: "M4A to MIDI", zh: "M4A 转 MIDI", "zh-TW": "M4A 轉 MIDI", fr: "M4A en MIDI", de: "M4A zu MIDI", es: "M4A a MIDI", ja: "M4A→MIDI", ko: "M4A→MIDI", pt: "M4A para MIDI", ru: "M4A в MIDI", it: "M4A in MIDI", id: "M4A ke MIDI", vi: "M4A sang MIDI", th: "M4A→MIDI", tr: "M4A→MIDI" },
    desc: {
      en: "iPhone Voice Memos & AAC to .mid",
      zh: "iPhone 语音备忘录 / AAC 直转 .mid",
      "zh-TW": "iPhone 語音備忘錄 / AAC 直轉 .mid",
      fr: "Mémos vocaux iPhone et AAC en .mid",
      de: "iPhone-Sprachmemos & AAC zu .mid",
      es: "Notas de voz iPhone y AAC a .mid",
      ja: "iPhone ボイスメモ・AAC を直接 .mid 化",
      ko: "아이폰 음성 메모·AAC를 바로 .mid 변환",
      pt: "Áudios do iPhone e AAC para .mid",
      ru: "Диктофон iPhone и AAC сразу в .mid",
      it: "Memo vocali iPhone e AAC in .mid",
      id: "Memo suara iPhone & AAC ke .mid",
      vi: "Ghi âm iPhone & AAC sang .mid",
      th: "แปลงไฟล์บันทึกเสียง iPhone / AAC เป็น .mid",
      tr: "iPhone Sesli Notlar ve AAC'yi .mid'e çevir",
    },
  },
  {
    href: "/audio-to-midi",
    label: { en: "Audio to MIDI", zh: "音频转 MIDI", "zh-TW": "音訊轉 MIDI", fr: "Audio en MIDI", de: "Audio zu MIDI", es: "Audio a MIDI", ja: "音声→MIDI", ko: "오디오→MIDI", pt: "Áudio para MIDI", ru: "Аудио в MIDI", it: "Audio in MIDI", id: "Audio ke MIDI", vi: "Âm thanh sang MIDI", th: "เสียง→MIDI", tr: "Ses→MIDI" },
    desc: {
      en: "Transcribe supported audio",
      zh: "支持多种音频格式本地转码",
      "zh-TW": "支援多種音訊格式本機轉 MIDI",
      fr: "Transcrire MP3, WAV, M4A, FLAC",
      de: "MP3, WAV, M4A & FLAC zu MIDI",
      es: "Transcribir MP3, WAV, M4A y FLAC",
      ja: "MP3・WAV・M4A・FLAC を MIDI 変換",
      ko: "MP3, WAV, M4A, FLAC을 MIDI로 채보",
      pt: "Transcrever MP3, WAV, M4A e FLAC",
      ru: "MP3, WAV, M4A, FLAC и микрофон",
      it: "MP3, WAV, M4A, FLAC e microfono",
      id: "MP3, WAV, M4A, FLAC & mikrofon",
      vi: "MP3, WAV, M4A, FLAC & micro",
      th: "MP3, WAV, M4A, FLAC และไมโครโฟน",
      tr: "MP3, WAV, M4A, FLAC ve mikrofon",
    },
  },
  {
    href: "/key-finder",
    label: { en: "Key Finder", zh: "调性检测", "zh-TW": "調性偵測", fr: "Tonalité", de: "Tonart-Finder", es: "Tonalidad", ja: "キー判定", ko: "키 찾기", pt: "Tom Musical", ru: "Тональность", it: "Tonalità", id: "Kunci Nada", vi: "Tìm tông nhạc", th: "หาคีย์เพลง", tr: "Ton Bulucu" },
    desc: {
      en: "Musical key, scale & Camelot",
      zh: "检测大小调、音阶与 Camelot 码",
      "zh-TW": "偵測大小調、音階與 Camelot 碼",
      fr: "Tonalité, gamme et roue Camelot",
      de: "Tonart, Tonleiter & Camelot",
      es: "Tonalidad, escala y Camelot",
      ja: "調・スケール・Camelot コード解析",
      ko: "조성, 음계 및 Camelot 코드 분석",
      pt: "Tonalidade, escala e Camelot",
      ru: "Тональность, гамма и Camelot",
      it: "Tonalità, scala e ruota Camelot",
      id: "Kunci nada, tangga nada & Camelot",
      vi: "Tông nhạc, âm giai & mã Camelot",
      th: "หาคีย์ สเกล และรหัส Camelot",
      tr: "Ton, gam notaları ve Camelot kodu",
    },
  },
  {
    href: "/midi-player",
    label: { en: "Online MIDI Player", zh: "在线 MIDI 播放器", "zh-TW": "線上 MIDI 播放器", fr: "Lecteur MIDI", de: "MIDI Player", es: "Reproductor MIDI", ja: "MIDI 再生", ko: "MIDI 플레이어", pt: "Player MIDI", ru: "MIDI-плеер", it: "Lettore MIDI", id: "Pemutar MIDI", vi: "Trình phát MIDI", th: "ตัวเล่น MIDI", tr: "MIDI Oynatıcı" },
    desc: {
      en: "Play .mid + Piano Roll",
      zh: "在线试听 .mid 与钢琴卷帘预览",
      "zh-TW": "線上試聽 .mid 與鋼琴捲簾預覽",
      fr: "Lire .mid et voir le Piano Roll",
      de: ".mid abspielen & Piano Roll",
      es: "Escuchar .mid y ver Piano Roll",
      ja: ".mid 即再生＆ピアノロール表示",
      ko: ".mid 즉시 재생 및 피아노 롤 미리보기",
      pt: "Ouvir .mid e ver Piano Roll",
      ru: "Слушать .mid и смотреть Piano Roll",
      it: "Ascolta .mid e guarda il Piano Roll",
      id: "Putar .mid & lihat Piano Roll",
      vi: "Phát .mid & xem Piano Roll",
      th: "เปิดฟัง .mid พร้อมดูเปียโนโรล",
      tr: ".mid dinle ve Piano Roll görüntüle",
    },
  },
  {
    href: "/mp3-tag-editor",
    label: { en: "MP3 Tag Editor", zh: "MP3 标签编辑器", "zh-TW": "MP3 標籤編輯器", fr: "Tags MP3", de: "MP3 Tag Editor", es: "Etiquetas MP3", ja: "MP3 タグ編集", ko: "MP3 태그 편집", pt: "Tags MP3", ru: "Теги MP3", it: "Tag MP3", id: "Tag MP3", vi: "Thẻ MP3", th: "แก้แท็ก MP3", tr: "MP3 Etiket" },
    desc: {
      en: "Edit ID3v2 tags & cover art",
      zh: "无损修改歌名、歌手与专辑封面",
      "zh-TW": "無損修改歌名、演出者與專輯封面",
      fr: "Éditer tags ID3v2 et pochette",
      de: "ID3v2-Tags & Cover bearbeiten",
      es: "Editar tags ID3v2 y portada",
      ja: "曲名・ジャケットを無劣化編集",
      ko: "ID3v2 태그 및 앨범 커버 무손실 편집",
      pt: "Editar tags ID3v2 e capa",
      ru: "Теги ID3v2 и обложка без потерь",
      it: "Tag ID3v2 e copertina senza perdita",
      id: "Edit tag ID3v2 & sampul tanpa kompresi",
      vi: "Sửa thẻ ID3v2 & ảnh bìa không nén lại",
      th: "แก้แท็ก ID3v2 และปกอัลบั้มไม่ลดคุณภาพ",
      tr: "Kayıpsız ID3v2 etiket ve kapak düzenle",
    },
  },
];

const ALL_NAV_TOOLS = [...DIRECT_NAV_TOOLS, ...MORE_TOOLS];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const langRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname() || "/";
  const locale = useLocale();
  const ui = getChromeUiCopy(locale).header;
  const basePath = stripLocalePrefix(pathname);

  const isMoreActive = MORE_TOOLS.some((t) => t.href === basePath);

  useEffect(() => {
    setMoreOpen(false);
    setLangOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen && !langOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (moreOpen && dropdownRef.current && !dropdownRef.current.contains(target)) {
        setMoreOpen(false);
      }
      if (langOpen && langRef.current && !langRef.current.contains(target)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen, langOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "/")}
          className="inline-flex min-h-11 items-center gap-2.5 font-display text-xl font-bold tracking-tight text-ink"
          aria-label="MP3toMIDI.cc Home"
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="64" height="64" rx="14" fill="#141312" />
            <rect x="12" y="25" width="4" height="14" rx="2" fill="#FBF9F5" opacity="0.55" />
            <rect x="19" y="17" width="4" height="30" rx="2" fill="#FBF9F5" opacity="0.85" />
            <rect x="26" y="22" width="4" height="20" rx="2" fill="#FBF9F5" />
            <rect x="36" y="17" width="16" height="6" rx="3" fill="#D94E1F" />
            <rect x="40" y="29" width="12" height="6" rx="3" fill="#FBF9F5" />
            <rect x="36" y="41" width="16" height="6" rx="3" fill="#D94E1F" />
          </svg>
          <span>
            MP3toMIDI<span className="text-accent">.cc</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={ui.toggleMenuAria}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Navigation: 5 Core Tools + More Tools Dropdown + Language Dropdown */}
        <nav aria-label="Primary" className="hidden items-center gap-1.5 lg:flex">
          {DIRECT_NAV_TOOLS.map((tool) => {
            const active = basePath === tool.href;
            return (
              <Link
                key={tool.href}
                href={localePath(locale, tool.href)}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-3 text-[0.92rem] font-medium transition-colors ${
                  active
                    ? "bg-accent-tint text-accent-hover"
                    : "text-ink-secondary hover:bg-subtle hover:text-ink"
                }`}
              >
                {tool.label[locale]}
              </Link>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => {
                setMoreOpen((prev) => !prev);
                setLangOpen(false);
              }}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[0.92rem] font-medium transition-colors ${
                moreOpen || isMoreActive
                  ? "bg-accent-tint text-accent-hover"
                  : "text-ink-secondary hover:bg-subtle hover:text-ink"
              }`}
            >
              <span>{ui.moreTools}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {moreOpen ? (
              <div
                role="menu"
                aria-label={ui.moreToolsAria}
                className="absolute right-0 top-[calc(100%+8px)] z-50 w-[290px] rounded-[14px] border border-hairline bg-surface p-2.5 shadow-[0_20px_48px_-16px_rgba(20,19,18,0.22)]"
              >
                <ul className="space-y-1">
                  {MORE_TOOLS.map((tool) => {
                    const active = basePath === tool.href;
                    return (
                      <li key={tool.href}>
                        <Link
                          href={localePath(locale, tool.href)}
                          role="menuitem"
                          onClick={() => setMoreOpen(false)}
                          className={`block rounded-lg px-3 py-2 transition-colors ${
                            active
                              ? "bg-accent-tint text-accent-hover"
                              : "text-ink hover:bg-subtle"
                          }`}
                        >
                          <span className="block font-display text-sm font-semibold">
                            {tool.label[locale]}
                          </span>
                          <span className="block text-xs text-ink-muted">
                            {tool.desc[locale]}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Language Dropdown Selector */}
          <div className="relative ml-1" ref={langRef}>
            <button
              type="button"
              onClick={() => {
                setLangOpen((prev) => !prev);
                setMoreOpen(false);
              }}
              aria-expanded={langOpen}
              aria-haspopup="true"
              aria-label={ui.selectLanguageAria}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs font-semibold transition-colors ${
                langOpen
                  ? "border-accent bg-accent-tint text-accent-hover"
                  : "border-hairline bg-surface text-ink-secondary hover:border-ink hover:text-ink"
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{LOCALE_META[locale].shortLabel}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform duration-150 ${langOpen ? "rotate-180" : ""}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {langOpen ? (
              <div
                role="menu"
                aria-label={ui.languagesAria}
                className="absolute right-0 top-[calc(100%+8px)] z-50 w-[168px] rounded-[12px] border border-hairline bg-surface p-1.5 shadow-[0_20px_48px_-16px_rgba(20,19,18,0.22)]"
              >
                <ul className="space-y-0.5">
                  {LOCALES.map((loc) => {
                    const active = loc === locale;
                    return (
                      <li key={loc}>
                        <Link
                          href={localePath(loc, basePath)}
                          role="menuitem"
                          onClick={() => setLangOpen(false)}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                            active
                              ? "bg-accent-tint font-semibold text-accent-hover"
                              : "text-ink hover:bg-subtle"
                          }`}
                        >
                          <span>{LOCALE_META[loc].label}</span>
                          {active ? (
                            <span className="font-mono text-xs" aria-hidden="true">
                              ✓
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>
        </nav>
      </div>

      {/* Mobile / Tablet Drawer */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-hairline bg-paper px-4 py-4 lg:hidden"
        >
          <span className="mb-2 block px-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            {ui.allFreeTools}
          </span>
          <div className="mb-4 grid grid-cols-2 gap-1.5">
            {ALL_NAV_TOOLS.map((tool) => {
              const active = basePath === tool.href;
              return (
                <Link
                  key={tool.href}
                  href={localePath(locale, tool.href)}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-medium ${
                    active
                      ? "border-accent-border bg-accent-tint text-accent-hover"
                      : "border-hairline bg-surface text-ink hover:bg-subtle"
                  }`}
                >
                  {tool.label[locale]}
                </Link>
              );
            })}
          </div>

          <div className="mb-3 border-t border-hairline pt-3">
            <span className="mb-2 block px-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              {ui.languageLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={localePath(loc, basePath)}
                    onClick={() => setMenuOpen(false)}
                    className={`inline-flex min-h-9 items-center rounded-lg border px-3 text-xs font-semibold ${
                      active
                        ? "border-accent-border bg-accent-tint text-accent-hover"
                        : "border-hairline bg-surface text-ink hover:bg-subtle"
                    }`}
                  >
                    {LOCALE_META[loc].label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1 border-t border-hairline pt-3">
            <Link
              href={localePath(locale, "/about")}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
            >
              {ui.about}
            </Link>
            <Link
              href={localePath(locale, "/contact")}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
            >
              {ui.contact}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
