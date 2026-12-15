import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Workbench } from "@/components/tool/Workbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Audio to MIDI Converter — Unlimited, Private & No Signup",
  description:
    "Convert supported audio files (MP3 and WAV) into playable MIDI notes right in your browser. Trim audio, preview the Piano Roll, and download .mid free.",
  alternates: getAlternates("en", "/audio-to-midi"),
};

const FORMAT_MATRIX = [
  {
    format: "MP3 (.mp3)",
    status: "Supported & Verified",
    notes: "Works across desktop Chrome, Edge, Safari, and mobile browsers.",
  },
  {
    format: "WAV PCM (.wav)",
    status: "Supported & Verified",
    notes: "Best option for clean DAW stems, studio pianos, and guitar takes.",
  },
  {
    format: "M4A / Voice Memos (.m4a)",
    status: "Convert to MP3/WAV first",
    notes: "Export or convert iPhone Voice Memos to WAV or MP3 before uploading.",
  },
  {
    format: "FLAC / OGG (.flac, .ogg)",
    status: "Planned after browser testing",
    notes: "Only formats verified across browsers are enabled to avoid silent decoding failures.",
  },
];

const AUDIO_FAQS: FaqItem[] = [
  {
    question: "What types of audio recordings transcribe best to MIDI?",
    lead: "Solo piano, clean acoustic or electric guitar, solo vocals, and isolated instrument stems work best.",
    body: "Polyphonic audio-to-MIDI models detect pitch most cleanly when one instrument plays without drums or thick reverb. If you are transcribing a full pop song, isolating the target stem first produces dramatically cleaner MIDI notes.",
  },
  {
    question: "Why does Audio to MIDI only list MP3 and WAV right now?",
    lead: "We only enable audio formats that decode reliably across desktop and mobile browsers.",
    body: "Rather than accepting every extension and failing silently on unsupported codecs, we restrict uploads to verified MP3 and PCM WAV files. If your clip is an M4A voice memo or FLAC file, convert it to WAV or MP3 first.",
  },
  {
    question: "How long does local audio-to-MIDI conversion take?",
    lead: "Most 15–60 second audio clips finish converting in a few seconds on modern desktop browsers.",
    body: "The first time you run conversion, your browser downloads and caches a lightweight ~916 KB open-source neural model. Subsequent conversions run immediately inside your browser memory without waiting in a server queue.",
  },
  {
    question: "Does converting audio to MIDI separate drums, bass, and vocals into tracks?",
    lead: "No, browser-based transcription outputs a single pitched MIDI note track rather than multi-instrument stems.",
    body: "It is designed for melodies, chords, solo instrument practice, and songwriting drafts—not full-band multitrack stem separation. Trimming to a cleaner section gives you the highest note precision.",
  },
];

export default function AudioToMidiPage() {
  return (
    <>
      <section
        aria-labelledby="audio-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="audio-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Audio to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Transcribe supported MP3 and WAV recordings into standard MIDI files locally in your browser—with trimming, Piano Roll preview, and zero uploads.
            </p>
          </div>

          <Workbench
            pageId="audio-to-midi"
            formatLabel="Currently verified: MP3 & WAV (PCM) · Processed locally"
            ctaLabel="Select Audio File to Convert"
          />
        </div>
      </section>

      {/* Supported Audio Format Table */}
      <section
        aria-labelledby="audio-formats-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Supported Audio Formats
          </span>
          <h2
            id="audio-formats-heading"
            className="mb-3 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Audio to MIDI Format Compatibility &amp; Best Practices
          </h2>
          <p className="mb-8 max-w-[66ch] text-base text-ink-secondary">
            Our online Audio to MIDI converter decodes recordings natively inside your browser via Web Audio API. Check the table below to see which audio formats work best for Audio to MIDI transcription.
          </p>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Audio Format</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Recommendation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {FORMAT_MATRIX.map((row) => (
                  <tr key={row.format}>
                    <td className="px-5 py-3.5 font-mono font-semibold text-ink">
                      {row.format}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-accent-hover">
                      {row.status}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3 Practical Tips for Cleaner Transcription */}
      <section
        aria-labelledby="audio-tips-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2
            id="audio-tips-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            3 Quick Ways to Get Cleaner Audio to MIDI Results
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                1. Trim Out Drums Before Audio to MIDI
              </h3>
              <p className="text-sm text-ink-secondary">
                Use the built-in Audio Trimmer to cut directly to the solo piano, acoustic guitar, or vocal hook before running Audio to MIDI conversion.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                2. Pair Audio to MIDI With BPM &amp; Key Finders
              </h3>
              <p className="text-sm text-ink-secondary">
                Detect your recording&apos;s tempo and musical key first so you can snap your exported .mid file cleanly onto the right DAW beat grid and scale.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                3. Preview Audio to MIDI Output Locally
              </h3>
              <p className="text-sm text-ink-secondary">
                Inspect every detected pitch on the Piano Roll and play back the synthesized MIDI right in your browser before downloading the .mid file.
              </p>
            </article>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="audio-to-midi" />
      <FaqSection items={AUDIO_FAQS} />
      <FinalCtaSection />
    </>
  );
}
