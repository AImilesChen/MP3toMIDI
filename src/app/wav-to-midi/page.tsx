import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Workbench } from "@/components/tool/Workbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free WAV to MIDI Converter — Unlimited, Lossless & No Signup",
  description:
    "Convert uncompressed WAV (PCM) recordings to playable MIDI (.mid) files locally in your browser. Trim clips, inspect Piano Roll notes, and export free with zero uploads.",
  alternates: getAlternates("en", "/wav-to-midi"),
};

const WAV_VS_MP3_TABLE = [
  {
    factor: "Audio Compression",
    wav: "Uncompressed PCM (lossless)",
    mp3: "Lossy psychoacoustic compression",
  },
  {
    factor: "Note Attack & Harmonics",
    wav: "Preserves crisp piano & guitar transients",
    mp3: "High-frequency smearing on low bitrates",
  },
  {
    factor: "Typical File Size (1 min)",
    wav: "~10 MB (44.1 kHz, 16-bit stereo)",
    mp3: "~1 – 1.5 MB (128–192 kbps)",
  },
  {
    factor: "Best Browser Clip Length",
    wav: "15 – 120 seconds (use Audio Trimmer)",
    mp3: "15 – 120 seconds (use Audio Trimmer)",
  },
];

const WAV_FAQS: FaqItem[] = [
  {
    question: "Does WAV to MIDI give cleaner results than MP3 to MIDI?",
    lead: "Often yes, because uncompressed WAV files avoid MP3 compression artifacts.",
    body: "Lossless PCM WAV recordings keep crisp note attacks and clean harmonic overtones—especially on solo piano, acoustic guitar, and studio vocal stems. Our browser engine decodes your WAV locally without shrinking or uploading it.",
  },
  {
    question: "Which WAV formats and bit depths are supported?",
    lead: "Standard uncompressed 16-bit and 24-bit PCM WAV files work best.",
    body: "Your browser decodes the WAV file using Web Audio API and resamples the selected clip to 22.05 kHz mono locally for pitch detection. Rare proprietary ADPCM or compressed WAV codecs may need conversion to standard PCM first.",
  },
  {
    question: "What if my uncompressed WAV file is large?",
    lead: "Use the built-in Audio Trimmer to convert one 15–120 second section at a time.",
    body: "Because uncompressed WAV recordings can easily reach 30–50 MB for a full song and transcription runs in your browser memory, trimming to the exact riff or chorus keeps local conversion fast and stable.",
  },
  {
    question: "Can I open the exported .mid file in Logic, Ableton, or FL Studio?",
    lead: "Yes, every export is a standard, watermark-free .mid file.",
    body: "Once you preview the transcribed notes on the Piano Roll and built-in synthesizer, download the .mid file and drag it straight into Logic Pro, Ableton Live, FL Studio, GarageBand, or MuseScore.",
  },
];

export default function WavToMidiPage() {
  return (
    <>
      <section
        aria-labelledby="wav-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="wav-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free WAV to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Transcribe uncompressed PCM WAV recordings into playable .mid notes—trim clips, inspect the Piano Roll, and download locally.
            </p>
          </div>

          <Workbench
            pageId="wav-to-midi"
            acceptAttr=".wav,audio/wav,audio/x-wav,.mp3,audio/mpeg"
            formatLabel="WAV (PCM) · MP3 · Local 22.05 kHz resampling in browser"
            ctaLabel="Select WAV File to Convert"
          />
        </div>
      </section>

      {/* Unique 3-Step WAV Workflow */}
      <section
        aria-labelledby="wav-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Convert WAV to MIDI
          </span>
          <h2
            id="wav-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How to Convert WAV to MIDI Online in 3 Steps
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Load Your PCM WAV Stem
              </h3>
              <p className="text-sm text-ink-secondary">
                Drop a lossless 16-bit or 24-bit WAV recording exported from your DAW, audio recorder, or stem splitter.
              </p>
            </article>

            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Trim to the Key Musical Phrase
              </h3>
              <p className="text-sm text-ink-secondary">
                Drag the Audio Trimmer handles to isolate a clean 15–120 second melody or chord loop for faster browser inference.
              </p>
            </article>

            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Verify Notes &amp; Export .mid
              </h3>
              <p className="text-sm text-ink-secondary">
                Check pitch accuracy on the Piano Roll, listen via the built-in synth, and download your standard .mid file.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* WAV vs MP3 Comparison Table */}
      <section
        aria-labelledby="wav-compare-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Format Comparison
          </span>
          <h2
            id="wav-compare-heading"
            className="mb-3 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            WAV to MIDI vs. MP3 to MIDI: Which Gives Cleaner Notes?
          </h2>
          <p className="mb-8 max-w-[66ch] text-base text-ink-secondary">
            When you convert WAV to MIDI from a lossless PCM stem instead of a compressed MP3, pitch-detection models receive cleaner note attacks and fewer harmonic artifacts.
          </p>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Factor</th>
                  <th className="px-5 py-3.5">WAV (PCM)</th>
                  <th className="px-5 py-3.5">MP3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {WAV_VS_MP3_TABLE.map((row) => (
                  <tr key={row.factor}>
                    <td className="px-5 py-3.5 font-medium text-ink">{row.factor}</td>
                    <td className="px-5 py-3.5 text-ink">{row.wav}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.mp3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Use Our Free WAV to MIDI Converter */}
      <section
        aria-labelledby="wav-why-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Built for Musicians &amp; Producers
          </span>
          <h2
            id="wav-why-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Why Use Our Browser-Based WAV to MIDI Converter
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Zero Upload Wait on Large WAV Files
              </h3>
              <p className="text-sm text-ink-secondary">
                Uncompressed WAV recordings can be 20–50 MB. Because our WAV to MIDI converter decodes audio locally in your browser, you skip slow server uploads completely.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Trim Stems Before WAV to MIDI Transcription
              </h3>
              <p className="text-sm text-ink-secondary">
                Use the built-in Audio Trimmer to select only the piano chord progression, guitar riff, or vocal take you want to convert from WAV to MIDI.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                DAW-Ready Standard .mid Export
              </h3>
              <p className="text-sm text-ink-secondary">
                Preview every transcribed note on the Piano Roll and built-in synthesizer, then export a clean .mid file ready for Ableton Live, FL Studio, Logic Pro, or GarageBand.
              </p>
            </article>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="wav-to-midi" />
      <FaqSection items={WAV_FAQS} />
      <FinalCtaSection />
    </>
  );
}
