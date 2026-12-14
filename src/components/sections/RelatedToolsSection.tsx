import Link from "next/link";

interface ToolItem {
  slug: string;
  href: string;
  title: string;
  desc: string;
  cta: string;
}

const ALL_TOOLS: ToolItem[] = [
  {
    slug: "mp3-to-midi",
    href: "/",
    title: "MP3 to MIDI",
    desc: "Convert MP3 recordings into playable MIDI notes with trimming and Piano Roll preview.",
    cta: "Open MP3 to MIDI →",
  },
  {
    slug: "wav-to-midi",
    href: "/wav-to-midi",
    title: "WAV to MIDI",
    desc: "Convert uncompressed WAV (PCM) recordings to playable .mid notes directly in your browser.",
    cta: "Open WAV to MIDI →",
  },
  {
    slug: "audio-to-midi",
    href: "/audio-to-midi",
    title: "Audio to MIDI",
    desc: "Transcribe supported audio clips into MIDI with built-in trimming and Piano Roll preview.",
    cta: "Open Audio to MIDI →",
  },
  {
    slug: "midi-player",
    href: "/midi-player",
    title: "Online MIDI Player",
    desc: "Play any .mid file in your browser with a built-in synthesizer and Piano Roll—no DAW required.",
    cta: "Open MIDI Player →",
  },
  {
    slug: "bpm-finder",
    href: "/bpm-finder",
    title: "BPM Finder",
    desc: "Estimate the tempo (beats per minute) of any MP3 or WAV track with half/double-time references.",
    cta: "Open BPM Finder →",
  },
  {
    slug: "key-finder",
    href: "/key-finder",
    title: "Key Finder",
    desc: "Estimate the musical key, relative major/minor scale, and 12-note pitch profile locally.",
    cta: "Open Key Finder →",
  },
  {
    slug: "chord-detector",
    href: "/chord-detector",
    title: "Chord Detector",
    desc: "Detect major and minor chord changes over time and click any chord to play that segment.",
    cta: "Open Chord Detector →",
  },
  {
    slug: "midi-to-mp3",
    href: "/midi-to-mp3",
    title: "MIDI to MP3",
    desc: "Synthesize any .mid file into playable 128 kbps MP3 and lossless WAV audio locally.",
    cta: "Open MIDI to MP3 →",
  },
  {
    slug: "midi-to-sheet-music",
    href: "/midi-to-sheet-music",
    title: "MIDI to Sheet Music",
    desc: "Preview MIDI notes as treble & bass staff notation, print to PDF, or export MusicXML.",
    cta: "Open Sheet Music →",
  },
  {
    slug: "mp3-tag-editor",
    href: "/mp3-tag-editor",
    title: "MP3 Tag Editor",
    desc: "Edit ID3v2 title, artist, album, year, genre, and album cover art locally with zero audio re-encoding.",
    cta: "Open Tag Editor →",
  },
];

export function RelatedToolsSection({
  excludeSlug = "mp3-to-midi",
}: {
  excludeSlug?: string;
}) {
  const visibleTools = ALL_TOOLS.filter((t) => t.slug !== excludeSlug);

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          05 / Free Browser Suite
        </span>
        <h2
          id="tools-heading"
          className="mb-3 max-w-[26ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          Free Browser Tools for Your Audio &amp; MIDI Workflow
        </h2>
        <p className="mb-10 max-w-[58ch] text-base text-ink-secondary">
          Explore companion tools—all 100% free, private, and browser-based.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="flex flex-col justify-between gap-4 rounded-[14px] border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-ink"
            >
              <div>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {tool.title}
                </h3>
                <p className="text-sm text-ink-secondary">{tool.desc}</p>
              </div>
              <span className="font-mono text-xs font-semibold text-accent-hover">
                {tool.cta}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
