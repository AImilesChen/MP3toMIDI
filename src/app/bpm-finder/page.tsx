import type { Metadata } from "next";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online BPM Finder — Detect Song Tempo in Your Browser",
  description:
    "Find the BPM (beats per minute) of any MP3 or WAV song locally in your browser. Includes half-time and double-time references—free with zero uploads.",
  alternates: { canonical: "/bpm-finder" },
};

const BPM_FAQS: FaqItem[] = [
  {
    question: "How does this online BPM Finder detect song tempo?",
    lead: "It analyzes onset energy peaks inside your browser to estimate beats per minute.",
    body: "Your MP3 or WAV audio is decoded locally via Web Audio API and scanned for rhythmic beat intervals between 60 and 180 BPM. Nothing is uploaded to a server, and you also get half-time and double-time tempo references.",
  },
  {
    question: "Why might a song show half-time or double-time BPM?",
    lead: "Rhythmic patterns can often be counted at two valid pulse speeds (such as 70 BPM vs. 140 BPM).",
    body: "Tracks with sparse percussion, acoustic ballads, or syncopated drums can produce ambiguous beat grids. Check the Half-Time and Double-Time cards alongside the main estimate to pick the tempo that fits your DAW grid.",
  },
  {
    question: "Does BPM Finder work on live recordings or classical piano?",
    lead: "It gives an approximate average, but tracks with rubato or tempo changes are harder to pin down.",
    body: "Automated BPM detection is most reliable on steady-tempo pop, electronic, hip-hop, and metronome-recorded tracks. Free-tempo solo pieces without clear percussive attacks will show a lower confidence estimate.",
  },
];

export default function BpmFinderPage() {
  return (
    <>
      <section
        aria-labelledby="bpm-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="bpm-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online BPM Finder
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Drop an MP3 or WAV file to estimate its tempo (BPM) locally in your browser—with half-time and double-time references.
            </p>
          </div>

          <AudioAnalysisWorkbench mode="bpm" />
        </div>
      </section>

      <RelatedToolsSection excludeSlug="bpm-finder" />
      <FaqSection items={BPM_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
