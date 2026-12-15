import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";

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
    title: { en: "MP3 to MIDI", zh: "MP3 转 MIDI" },
    desc: {
      en: "Convert MP3 recordings into playable MIDI notes with trimming and Piano Roll preview.",
      zh: "浏览器本地将 MP3 音频转为标准 MIDI 音符，支持裁剪与钢琴卷帘预览。",
    },
    cta: { en: "Open MP3 to MIDI →", zh: "打开 MP3 转 MIDI →" },
  },
  {
    slug: "wav-to-midi",
    href: "/wav-to-midi",
    title: { en: "WAV to MIDI", zh: "WAV 转 MIDI" },
    desc: {
      en: "Convert uncompressed WAV (PCM) recordings to playable .mid notes directly in your browser.",
      zh: "将无损 PCM WAV 录音直接在本地转为可编辑的 .mid 音符文件。",
    },
    cta: { en: "Open WAV to MIDI →", zh: "打开 WAV 转 MIDI →" },
  },
  {
    slug: "audio-to-midi",
    href: "/audio-to-midi",
    title: { en: "Audio to MIDI", zh: "音频转 MIDI" },
    desc: {
      en: "Transcribe supported audio clips into MIDI with built-in trimming and Piano Roll preview.",
      zh: "支持多种常见音频格式本地扒谱转 MIDI，附带波形裁剪与即时试听。",
    },
    cta: { en: "Open Audio to MIDI →", zh: "打开音频转 MIDI →" },
  },
  {
    slug: "midi-player",
    href: "/midi-player",
    title: { en: "Online MIDI Player", zh: "在线 MIDI 播放器" },
    desc: {
      en: "Play any .mid file in your browser with a built-in synthesizer and Piano Roll—no DAW required.",
      zh: "无需安装宿主软件，直接在浏览器播放任意 .mid 并查看钢琴卷帘音符。",
    },
    cta: { en: "Open MIDI Player →", zh: "打开 MIDI 播放器 →" },
  },
  {
    slug: "bpm-finder",
    href: "/bpm-finder",
    title: { en: "BPM Finder", zh: "BPM 测速工具" },
    desc: {
      en: "Estimate the tempo (beats per minute) of any MP3 or WAV track with half/double-time references.",
      zh: "本地测算歌曲 BPM 速度、半速/倍速参考，附带节拍器与手动打拍。",
    },
    cta: { en: "Open BPM Finder →", zh: "打开 BPM 测速 →" },
  },
  {
    slug: "key-finder",
    href: "/key-finder",
    title: { en: "Key Finder", zh: "调性检测工具" },
    desc: {
      en: "Estimate the musical key, relative major/minor scale, and 12-note pitch profile locally.",
      zh: "本地分析歌曲大小调、音阶音符、Camelot 混音码与 12 音高能量图。",
    },
    cta: { en: "Open Key Finder →", zh: "打开调性检测 →" },
  },
  {
    slug: "chord-detector",
    href: "/chord-detector",
    title: { en: "Chord Detector", zh: "和弦检测工具" },
    desc: {
      en: "Detect major and minor chord changes over time with piano diagrams, transpose, and MIDI export.",
      zh: "实时检测歌曲和弦走向，配钢琴键位图、慢放移调与一键导出 .mid 和弦轨。",
    },
    cta: { en: "Open Chord Detector →", zh: "打开和弦检测 →" },
  },
  {
    slug: "midi-to-mp3",
    href: "/midi-to-mp3",
    title: { en: "MIDI to MP3", zh: "MIDI 转 MP3" },
    desc: {
      en: "Synthesize any .mid file into playable 128 kbps MP3 and lossless WAV audio locally.",
      zh: "内置钢琴音色本地将 .mid 合成导出为 128 kbps MP3 或无损 WAV 音频。",
    },
    cta: { en: "Open MIDI to MP3 →", zh: "打开 MIDI 转 MP3 →" },
  },
  {
    slug: "midi-to-sheet-music",
    href: "/midi-to-sheet-music",
    title: { en: "MIDI to Sheet Music", zh: "MIDI 转五线谱" },
    desc: {
      en: "Preview MIDI notes as treble & bass staff notation, print to PDF, or export MusicXML.",
      zh: "将 MIDI 音符渲染为高/低音大谱表五线谱，支持打印 PDF 或导出 MusicXML。",
    },
    cta: { en: "Open Sheet Music →", zh: "打开五线谱预览 →" },
  },
  {
    slug: "mp3-tag-editor",
    href: "/mp3-tag-editor",
    title: { en: "MP3 Tag Editor", zh: "MP3 标签编辑器" },
    desc: {
      en: "Edit ID3v2 title, artist, album, year, genre, and album cover art locally with zero audio re-encoding.",
      zh: "浏览器无损编辑 MP3 的歌名、歌手、专辑、年份、流派与专辑封面图。",
    },
    cta: { en: "Open Tag Editor →", zh: "打开标签编辑器 →" },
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
  const isZh = locale === "zh";

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          {isZh ? "05 / 免费浏览器音频工具箱" : "05 / Free Browser Suite"}
        </span>
        <h2
          id="tools-heading"
          className="mb-3 max-w-[26ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          {isZh
            ? "一站式音频与 MIDI 免费工具"
            : "Free Browser Tools for Your Audio & MIDI Workflow"}
        </h2>
        <p className="mb-10 max-w-[58ch] text-base text-ink-secondary">
          {isZh
            ? "探索更多配套工具——全部 100% 免费、隐私优先、浏览器本地运行。"
            : "Explore companion tools—all 100% free, private, and browser-based."}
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
