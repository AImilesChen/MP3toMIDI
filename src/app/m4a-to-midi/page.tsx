import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Workbench } from "@/components/tool/Workbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free M4A to MIDI Converter Online — iPhone Voice Memos to .mid",
  description:
    "Convert M4A (AAC) files and iPhone Voice Memos directly into editable MIDI (.mid) notes in your browser. 100% free, no signup, built-in trimming & Piano Roll preview.",
  alternates: getAlternates("en", "/m4a-to-midi"),
};

const M4A_COMPARISON = [
  {
    format: "M4A / AAC (.m4a)",
    source: "iPhone Voice Memos, macOS, Android voice recorders, Apple Music exports",
    note: "Decode directly in browser—no need to convert to MP3 first (avoids double lossy compression)",
  },
  {
    format: "MP3 (.mp3)",
    source: "Songs, backing tracks, shared demos",
    note: "Widely compatible; slightly lower efficiency than AAC at the same bitrate",
  },
  {
    format: "WAV (.wav)",
    source: "Studio stems and uncompressed DAW exports",
    note: "Highest pitch clarity for complex polyphonic piano or acoustic recordings",
  },
];

const M4A_FAQS: FaqItem[] = [
  {
    question: "How do I convert an iPhone Voice Memo (.m4a) into a MIDI file?",
    lead: "In iPhone Voice Memos, tap Share → Save to Files (or AirDrop to Mac), then drop the .m4a file right here.",
    body: "Use the built-in waveform trimmer to cut out handling noise at the start or end, choose Clean or Balanced quality, preview the notes on the Piano Roll, and download a standard .mid file.",
  },
  {
    question: "Do I need to convert M4A to MP3 or WAV before converting to MIDI?",
    lead: "No — our browser engine decodes M4A (AAC) natively without re-encoding.",
    body: "Converting M4A to MP3 first only adds extra compression artifacts. Dropping your original .m4a file directly is faster and produces cleaner MIDI transcription.",
  },
  {
    question: "My phone M4A recording has room noise or hummed vocals—how do I get cleaner notes?",
    lead: "Trim to a focused 15–60 second phrase and switch Quality to Clean—or use our Vocal to MIDI tool for humming.",
    body: "Clean mode raises note detection thresholds to ignore background hiss. For sung or hummed voice memos, our Vocal to MIDI tool also adds Monophonic Lock and a Breath Filter.",
  },
  {
    question: "Can I import the exported .mid file into GarageBand, Logic Pro, or FL Studio?",
    lead: "Yes — the downloaded .mid is a standard SMF file compatible with every DAW.",
    body: "Drag it straight into GarageBand (Mac/iPad), Logic Pro, Ableton Live, FL Studio, or MuseScore to assign any virtual instrument or quantize the rhythm.",
  },
];

export default function M4aToMidiPage() {
  return (
    <>
      <section
        aria-labelledby="m4a-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="m4a-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online M4A to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Turn iPhone Voice Memos and M4A (AAC) recordings directly into playable MIDI (.mid) notes in your browser—with waveform trimming, Piano Roll preview, and zero uploads.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 100% Free
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Native M4A / AAC
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> No Signup
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Local in Browser
              </span>
            </div>
          </div>

          <Workbench
            pageId="m4a-to-midi"
            acceptAttr=".m4a,.aac,.mp4,.mp3,.wav,audio/*"
            ctaLabel="Choose M4A / Voice Memo"
          />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="m4a-steps-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            01 / Voice Memo to MIDI
          </span>
          <h2
            id="m4a-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Convert M4A &amp; iPhone Voice Memos to MIDI in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Drop Your M4A or Voice Memo",
                desc: "Export your .m4a recording from iPhone Voice Memos or Android and open it directly—no MP3 conversion needed.",
              },
              {
                num: "02",
                title: "Trim Handling Noise & Pick Quality",
                desc: "Drag the waveform handles to cut phone-handling clicks at the start or end, then pick Clean, Balanced, or Detailed.",
              },
              {
                num: "03",
                title: "Preview on Piano Roll & Download .mid",
                desc: "Listen back with our built-in synth and download a standard .mid file ready for GarageBand, Logic Pro, or FL Studio.",
              },
            ].map((step) => (
              <article
                key={step.num}
                className="rounded-[14px] border border-hairline bg-surface p-6"
              >
                <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  Step {step.num}
                </span>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-secondary">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Format Comparison Table */}
      <section
        aria-labelledby="m4a-table-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            02 / M4A vs MP3 vs WAV
          </span>
          <h2
            id="m4a-table-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Why Direct M4A to MIDI Beats Converting to MP3 First
          </h2>
          <div className="overflow-x-auto rounded-[16px] border border-hairline bg-surface">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase text-ink-muted">
                  <th className="px-5 py-3.5 font-semibold">Format</th>
                  <th className="px-5 py-3.5 font-semibold">Common Sources</th>
                  <th className="px-5 py-3.5 font-semibold">MIDI Transcription Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {M4A_COMPARISON.map((row) => (
                  <tr key={row.format}>
                    <td className="px-5 py-3.5 font-semibold text-ink">{row.format}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.source}</td>
                    <td className="px-5 py-3.5 text-ink">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="m4a-to-midi" />
      <FaqSection items={M4A_FAQS} />
      <FinalCtaSection />
    </>
  );
}
