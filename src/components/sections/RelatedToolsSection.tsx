import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";

interface ToolItem {
  slug: string;
  href: string;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  cta: Record<Locale, string>;
}

const ALL_TOOLS: ToolItem[] = [
  {
    slug: "mp3-to-midi",
    href: "/",
    title: { en: "MP3 to MIDI", zh: "MP3 转 MIDI", fr: "MP3 en MIDI", de: "MP3 zu MIDI", es: "MP3 a MIDI" },
    desc: {
      en: "Convert MP3 recordings into playable MIDI notes with trimming and Piano Roll preview.",
      zh: "浏览器本地将 MP3 音频转为标准 MIDI 音符，支持裁剪与钢琴卷帘预览。",
      fr: "Convertissez vos MP3 en notes MIDI jouables avec découpe et aperçu Piano Roll.",
      de: "MP3 lokal in MIDI-Noten umwandeln mit Trimmer und Piano-Roll-Vorschau.",
      es: "Convierte MP3 a notas MIDI con recorte y vista previa en Piano Roll.",
    },
    cta: { en: "Open MP3 to MIDI →", zh: "打开 MP3 转 MIDI →", fr: "Ouvrir MP3 en MIDI →", de: "MP3 zu MIDI öffnen →", es: "Abrir MP3 a MIDI →" },
  },
  {
    slug: "wav-to-midi",
    href: "/wav-to-midi",
    title: { en: "WAV to MIDI", zh: "WAV 转 MIDI", fr: "WAV en MIDI", de: "WAV zu MIDI", es: "WAV a MIDI" },
    desc: {
      en: "Convert uncompressed WAV (PCM) recordings to playable .mid notes directly in your browser.",
      zh: "将无损 PCM WAV 录音直接在本地转为可编辑的 .mid 音符文件。",
      fr: "Convertissez vos WAV PCM sans perte en notes .mid directement dans votre navigateur.",
      de: "Unkomprimierte PCM-WAV-Dateien direkt im Browser in .mid umwandeln.",
      es: "Convierte grabaciones WAV PCM sin pérdida a .mid en tu navegador.",
    },
    cta: { en: "Open WAV to MIDI →", zh: "打开 WAV 转 MIDI →", fr: "Ouvrir WAV en MIDI →", de: "WAV zu MIDI öffnen →", es: "Abrir WAV a MIDI →" },
  },
  {
    slug: "audio-to-midi",
    href: "/audio-to-midi",
    title: { en: "Audio to MIDI", zh: "音频转 MIDI", fr: "Audio en MIDI", de: "Audio zu MIDI", es: "Audio a MIDI" },
    desc: {
      en: "Transcribe supported audio clips into MIDI with built-in trimming and Piano Roll preview.",
      zh: "支持多种常见音频格式本地扒谱转 MIDI，附带波形裁剪与即时试听。",
      fr: "Transcrivez vos fichiers MP3, WAV, M4A ou FLAC en MIDI localement.",
      de: "MP3, WAV, M4A, FLAC oder Mikrofonaufnahmen lokal in MIDI transkribieren.",
      es: "Transcribe MP3, WAV, M4A, FLAC o voz de micrófono a MIDI en local.",
    },
    cta: { en: "Open Audio to MIDI →", zh: "打开音频转 MIDI →", fr: "Ouvrir Audio en MIDI →", de: "Audio zu MIDI öffnen →", es: "Abrir Audio a MIDI →" },
  },
  {
    slug: "midi-player",
    href: "/midi-player",
    title: { en: "Online MIDI Player", zh: "在线 MIDI 播放器", fr: "Lecteur MIDI", de: "Online MIDI Player", es: "Reproductor MIDI" },
    desc: {
      en: "Play any .mid file in your browser with a built-in synthesizer and Piano Roll—no DAW required.",
      zh: "无需安装宿主软件，直接在浏览器播放任意 .mid 并查看钢琴卷帘音符。",
      fr: "Écoutez tout fichier .mid avec synthétiseur intégré et Piano Roll sans DAW.",
      de: "Beliebige .mid-Dateien im Browser mit Synthesizer & Piano Roll abspielen.",
      es: "Reproduce cualquier .mid con sintetizador y Piano Roll sin instalar DAW.",
    },
    cta: { en: "Open MIDI Player →", zh: "打开 MIDI 播放器 →", fr: "Ouvrir le lecteur →", de: "MIDI Player öffnen →", es: "Abrir reproductor →" },
  },
  {
    slug: "bpm-finder",
    href: "/bpm-finder",
    title: { en: "BPM Finder", zh: "BPM 测速工具", fr: "Détecteur de BPM", de: "BPM Finder", es: "Detector de BPM" },
    desc: {
      en: "Estimate the tempo (beats per minute) of any MP3 or WAV track with half/double-time references.",
      zh: "本地测算歌曲 BPM 速度、半速/倍速参考，附带节拍器与手动打拍。",
      fr: "Mesurez le BPM, le demi/double-tempo et vérifiez au métronome ou Tap Tempo.",
      de: "Song-Tempo (BPM) mit Halb-/Doppeltempo, Metronom & Tap Tempo bestimmen.",
      es: "Mide el tempo (BPM) con mitad/doble tempo, metrónomo y Tap Tempo.",
    },
    cta: { en: "Open BPM Finder →", zh: "打开 BPM 测速 →", fr: "Ouvrir BPM →", de: "BPM Finder öffnen →", es: "Abrir BPM →" },
  },
  {
    slug: "key-finder",
    href: "/key-finder",
    title: { en: "Key Finder", zh: "调性检测工具", fr: "Détecteur de tonalité", de: "Tonart-Finder", es: "Detector de tonalidad" },
    desc: {
      en: "Estimate the musical key, relative major/minor scale, and 12-note pitch profile locally.",
      zh: "本地分析歌曲大小调、音阶音符、Camelot 混音码与 12 音高能量图。",
      fr: "Identifiez tonalité, gamme, code Camelot et chromagramme en local.",
      de: "Tonart, Tonleiter, Camelot-Code und 12-Ton-Chromagramm lokal erkennen.",
      es: "Detecta tonalidad, escala, código Camelot y cromagrama en local.",
    },
    cta: { en: "Open Key Finder →", zh: "打开调性检测 →", fr: "Ouvrir Tonalité →", de: "Tonart-Finder öffnen →", es: "Abrir Tonalidad →" },
  },
  {
    slug: "chord-detector",
    href: "/chord-detector",
    title: { en: "Chord Detector", zh: "和弦检测工具", fr: "Détecteur d'accords", de: "Akkord-Finder", es: "Detector de acordes" },
    desc: {
      en: "Detect major and minor chord changes over time with piano diagrams, transpose, and MIDI export.",
      zh: "实时检测歌曲和弦走向，配钢琴键位图、慢放移调与一键导出 .mid 和弦轨。",
      fr: "Relevez les accords en temps réel avec diagramme piano, transposition et export .mid.",
      de: "Akkordfolgen live erkennen mit Klavierdiagramm, Transponieren & .mid-Export.",
      es: "Detecta acordes en vivo con diagrama de piano, transposición y .mid.",
    },
    cta: { en: "Open Chord Detector →", zh: "打开和弦检测 →", fr: "Ouvrir Accords →", de: "Akkord-Finder öffnen →", es: "Abrir Acordes →" },
  },
  {
    slug: "midi-to-mp3",
    href: "/midi-to-mp3",
    title: { en: "MIDI to MP3", zh: "MIDI 转 MP3", fr: "MIDI en MP3", de: "MIDI zu MP3", es: "MIDI a MP3" },
    desc: {
      en: "Synthesize any .mid file into playable 128 kbps MP3 and lossless WAV audio locally.",
      zh: "内置钢琴音色本地将 .mid 合成导出为 128 kbps MP3 或无损 WAV 音频。",
      fr: "Synthétisez tout fichier .mid en MP3 128 kbps et WAV sans perte en local.",
      de: ".mid-Dateien lokal in abspielbare 128-kbps-MP3 und verlustfreie WAV rendern.",
      es: "Sintetiza cualquier .mid a MP3 de 128 kbps y WAV sin pérdida en local.",
    },
    cta: { en: "Open MIDI to MP3 →", zh: "打开 MIDI 转 MP3 →", fr: "Ouvrir MIDI en MP3 →", de: "MIDI zu MP3 öffnen →", es: "Abrir MIDI a MP3 →" },
  },
  {
    slug: "midi-to-sheet-music",
    href: "/midi-to-sheet-music",
    title: { en: "MIDI to Sheet Music", zh: "MIDI 转五线谱", fr: "MIDI en partition", de: "MIDI zu Noten", es: "MIDI a partitura" },
    desc: {
      en: "Preview MIDI notes as treble & bass staff notation, print to PDF, or export MusicXML.",
      zh: "将 MIDI 音符渲染为高/低音大谱表五线谱，支持打印 PDF 或导出 MusicXML。",
      fr: "Affichez vos notes MIDI en partition clés de sol/fa, PDF ou MusicXML.",
      de: "MIDI als Klaviernoten (Violin-/Bassschlüssel) anzeigen, drucken oder MusicXML laden.",
      es: "Convierte MIDI en partitura de piano (sol/fa), PDF o MusicXML.",
    },
    cta: { en: "Open Sheet Music →", zh: "打开五线谱预览 →", fr: "Ouvrir Partitions →", de: "Noten öffnen →", es: "Abrir Partituras →" },
  },
  {
    slug: "mp3-tag-editor",
    href: "/mp3-tag-editor",
    title: { en: "MP3 Tag Editor", zh: "MP3 标签编辑器", fr: "Éditeur de tags MP3", de: "MP3 Tag Editor", es: "Editor de etiquetas MP3" },
    desc: {
      en: "Edit ID3v2 title, artist, album, year, genre, and album cover art locally with zero audio re-encoding.",
      zh: "浏览器无损编辑 MP3 的歌名、歌手、专辑、年份、流派与专辑封面图。",
      fr: "Modifiez titre, artiste, album, genre et pochette ID3v2 sans réencodage.",
      de: "ID3v2-Titel, Künstler, Album, Genre & Cover verlustfrei lokal bearbeiten.",
      es: "Edita título, artista, álbum, género y portada ID3v2 sin recodificar.",
    },
    cta: { en: "Open Tag Editor →", zh: "打开标签编辑器 →", fr: "Ouvrir Tags MP3 →", de: "Tag Editor öffnen →", es: "Abrir Etiquetas MP3 →" },
  },
];

export function RelatedToolsSection({
  excludeSlug = "mp3-to-midi",
  locale = "en",
}: {
  excludeSlug?: string;
  locale?: Locale;
}) {
  const visibleTools = ALL_TOOLS.filter((t) => t.slug !== excludeSlug);
  const ui = getUiCopy(locale).relatedTools;

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          {ui.kicker}
        </span>
        <h2
          id="tools-heading"
          className="mb-3 max-w-[26ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          {ui.heading}
        </h2>
        <p className="mb-10 max-w-[58ch] text-base text-ink-secondary">
          {ui.subtitle}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTools.map((tool) => (
            <Link
              key={tool.slug}
              href={localePath(locale, tool.href)}
              className="flex flex-col justify-between gap-4 rounded-[14px] border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-ink"
            >
              <div>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {tool.title[locale]}
                </h3>
                <p className="text-sm text-ink-secondary">{tool.desc[locale]}</p>
              </div>
              <span className="font-mono text-xs font-semibold text-accent-hover">
                {tool.cta[locale]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
