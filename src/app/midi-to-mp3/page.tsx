import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { MidiToMp3Workbench } from "@/components/tool/MidiToMp3Workbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online MIDI to MP3 Converter — Synthesize .mid to MP3 & WAV",
  description:
    "Convert MIDI (.mid) files to playable 128 kbps MP3 and lossless WAV audio locally in your browser using a clean piano synthesizer—free with zero uploads.",
  alternates: getAlternates("en", "/midi-to-mp3"),
};

const FORMAT_COMPARE = [
  {
    format: "MIDI (.mid)",
    size: "~1 – 50 KB",
    bestFor: "Editing notes in a DAW, Synthesia piano practice, or MuseScore sheet music",
  },
  {
    format: "MP3 (128 kbps)",
    size: "~1 MB / min",
    bestFor: "Sharing melodies by email/chat, playing on any phone, or quick demos",
  },
  {
    format: "WAV (16-bit PCM)",
    size: "~5 MB / min (mono)",
    bestFor: "Lossless import into video editors or audio mastering workflows",
  },
];

const MIDI_TO_MP3_FAQS: FaqItem[] = [
  {
    question: "How does MIDI to MP3 conversion work in a web browser?",
    lead: "Our tool synthesizes every MIDI note into audio waveforms and encodes them into MP3 locally.",
    body: "Because MIDI files only store note instructions rather than recorded sound, converting MIDI to MP3 requires a synthesizer and an MP3 encoder. Both steps run directly inside your browser so you can listen and download .mp3 or .wav immediately.",
  },
  {
    question: "Why does the converted MP3 sound like a clean piano?",
    lead: "We use a lightweight built-in piano synthesizer so conversion works instantly without huge downloads.",
    body: "MIDI files do not bundle instrument recordings. If you want orchestral strings, acoustic guitars, or custom studio VST sounds, load your .mid file into a DAW like GarageBand, FL Studio, Logic, or Ableton.",
  },
  {
    question: "Should I download MP3 or lossless WAV?",
    lead: "Choose MP3 for sharing and everyday listening, or WAV if you plan to edit the audio further.",
    body: "Our 128 kbps MP3 export plays on every phone, car stereo, and browser with a small file size, while the 16-bit PCM WAV option avoids lossy compression for video editing or DAW import.",
  },
  {
    question: "Are my MIDI files uploaded to a server during conversion?",
    lead: "No, synthesis and MP3 encoding happen 100% inside your own browser.",
    body: "Your .mid file and the rendered .mp3 / .wav audio never leave your device and are cleared from memory when you close or refresh the tab.",
  },
];

export default function MidiToMp3Page() {
  return (
    <>
      <section
        aria-labelledby="midi-mp3-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="midi-mp3-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free MIDI to MP3 Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Synthesize any .mid file into playable MP3 and lossless WAV audio right in your browser—free, fast, and private.
            </p>
          </div>

          <MidiToMp3Workbench />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="midi-mp3-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Convert MIDI to MP3
          </span>
          <h2
            id="midi-mp3-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How to Convert MIDI to MP3 Online in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Select Your .mid File
              </h3>
              <p className="text-sm text-ink-secondary">
                Drop any standard MIDI file into the workbench—no upload wait time or file-size paywall.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Synthesize &amp; Preview Locally
              </h3>
              <p className="text-sm text-ink-secondary">
                Our browser synthesizer renders every note into clean piano audio and encodes a 128 kbps MP3 automatically.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Download .mp3 or Lossless .wav
              </h3>
              <p className="text-sm text-ink-secondary">
                Listen directly on the page, check the Piano Roll, and save your MP3 or uncompressed WAV in one click.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Format Comparison Table */}
      <section
        aria-labelledby="midi-mp3-table-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Output Format Guide
          </span>
          <h2
            id="midi-mp3-table-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            MIDI to MP3 vs. MIDI to WAV — Which Export Should You Choose?
          </h2>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Format</th>
                  <th className="px-5 py-3.5">Typical Size</th>
                  <th className="px-5 py-3.5">Best Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {FORMAT_COMPARE.map((row) => (
                  <tr key={row.format}>
                    <td className="px-5 py-3.5 font-mono font-semibold text-ink">
                      {row.format}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-accent-hover">
                      {row.size}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="midi-to-mp3" />
      <FaqSection items={MIDI_TO_MP3_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
