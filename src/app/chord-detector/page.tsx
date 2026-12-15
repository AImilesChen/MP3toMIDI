import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online Chord Detector — Piano Diagrams, Transpose & MIDI",
  description:
    "Detect major and minor chord progressions over time from any MP3 or WAV song locally in your browser. Click any chord segment to play back that moment—100% free.",
  alternates: getAlternates("en", "/chord-detector"),
};

const PROGRESSION_TABLE = [
  { name: "Pop Anthem (I – V – vi – IV)", exampleC: "C – G – Am – F", feel: "Uplifting, catchy pop & rock" },
  { name: "Sensitive / Emotional (vi – IV – I – V)", exampleC: "Am – F – C – G", feel: "Modern ballads & acoustic covers" },
  { name: "50s / Doo-Wop (I – vi – IV – V)", exampleC: "C – Am – F – G", feel: "Classic piano & guitar singalongs" },
  { name: "Jazz / R&B Turnaround (ii – V – I)", exampleC: "Dm – G – C", feel: "Smooth resolution & lo-fi loops" },
  { name: "Minor Epic (i – VI – III – VII)", exampleC: "Am – F – C – G", feel: "Cinematic & electronic progressions" },
];

const CHORD_FAQS: FaqItem[] = [
  {
    question: "Can I listen to each detected chord segment to verify it?",
    lead: "Yes, click any chord block on the timeline to play that exact audio segment.",
    body: "After analysis finishes, chords are listed in chronological order with start and end timestamps. Clicking a chord jumps the audio player directly to that moment so you can confirm it by ear.",
  },
  {
    question: "Which chord types does the Chord Detector recognize?",
    lead: "It focuses on the 24 core major and minor triads across all 12 pitch classes.",
    body: "On clean piano, acoustic guitar, or chord-driven tracks, triad matching gives a practical starting chord chart. Complex jazz extensions (7th, 9th, sus4) or dense distorted mixes may simplify to their closest major or minor triad.",
  },
  {
    question: "Does Chord Detector work better on solo instruments than full mixes?",
    lead: "Yes, cleaner harmonic recordings always produce more accurate chord timelines.",
    body: "Heavy drums, loud vocals, and thick reverb introduce overtones that can blur chord boundaries. For best results, use solo piano, clean guitar, or isolated backing tracks—and treat the output as a fast ear-training draft.",
  },
  {
    question: "Are my audio files uploaded to a server to detect chords?",
    lead: "No, chord detection runs 100% locally inside your browser using Web Audio API.",
    body: "Your MP3 or WAV recording never leaves your device and is cleared from memory when you close or refresh the browser tab.",
  },
];

export default function ChordDetectorPage() {
  return (
    <>
      <section
        aria-labelledby="chord-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="chord-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online Chord Detector
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Detect chord changes over time from any MP3 or WAV file and click any chord block to play that exact moment—locally in your browser.
            </p>
          </div>

          <AudioAnalysisWorkbench mode="chord" />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="chord-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Find Chords of a Song
          </span>
          <h2
            id="chord-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How to Use Our Online Chord Detector in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Drop Your MP3 or WAV Track
              </h3>
              <p className="text-sm text-ink-secondary">
                Choose a piano, guitar, or song clip from your device—decoded locally with zero server uploads.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Read the Chronological Chord Grid
              </h3>
              <p className="text-sm text-ink-secondary">
                Review each detected major or minor triad with exact start and end timestamps plus a list of unique chords used.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Click Any Chord to Play That Moment
              </h3>
              <p className="text-sm text-ink-secondary">
                Tap any chord card to jump straight to that timestamp in the audio player so you can verify and practice along.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Common Chord Progressions Reference Table */}
      <section
        aria-labelledby="chord-table-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Chord Progression Cheat Sheet
          </span>
          <h2
            id="chord-table-heading"
            className="mb-3 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Common Chord Progressions Spotted by Our Chord Detector
          </h2>
          <p className="mb-8 max-w-[66ch] text-base text-ink-secondary">
            Recognizing these five classic progressions makes it much faster to spot patterns when checking detected chords by ear.
          </p>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Progression Pattern</th>
                  <th className="px-5 py-3.5">Example in C Major / A Minor</th>
                  <th className="px-5 py-3.5">Typical Style</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {PROGRESSION_TABLE.map((row) => (
                  <tr key={row.name}>
                    <td className="px-5 py-3.5 font-medium text-ink">{row.name}</td>
                    <td className="px-5 py-3.5 font-mono font-semibold text-accent-hover">
                      {row.exampleC}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.feel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="chord-detector" />
      <FaqSection items={CHORD_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
