import type { Metadata } from "next";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online Chord Detector — Find Chords From Audio in Browser",
  description:
    "Detect major and minor chord changes over time from MP3 or WAV audio right in your browser. Click any chord segment to play back that moment—free and private.",
  alternates: { canonical: "/chord-detector" },
};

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

      <RelatedToolsSection excludeSlug="chord-detector" />
      <FaqSection items={CHORD_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
