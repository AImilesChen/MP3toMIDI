import type { Metadata } from "next";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online Key Finder — Detect Song Musical Key & Scale",
  description:
    "Estimate the musical key (major or minor) and relative key of any MP3 or WAV song locally in your browser. View top candidates and pitch energy—100% free.",
  alternates: { canonical: "/key-finder" },
};

const KEY_FAQS: FaqItem[] = [
  {
    question: "How accurate is browser-based musical key detection?",
    lead: "It provides strong estimates on clear tonal music, while complex or modulating tracks may show multiple candidates.",
    body: "Our Key Finder computes a 12-pitch-class chromagram locally in your browser and compares it against major and minor key profiles. We display the top 3 key candidates and relative major/minor so you can verify by ear.",
  },
  {
    question: "What is a relative key, and why is it shown?",
    lead: "A relative major and minor key share the exact same seven notes (for example, C Major and A Minor).",
    body: "Because both keys use identical pitch classes, automated detectors occasionally rank the relative key right behind the primary key. Showing both helps you match the tonal center of your track quickly.",
  },
  {
    question: "Are my audio files uploaded to a server to find the key?",
    lead: "No, all pitch and key analysis runs 100% locally in your browser.",
    body: "Your MP3 or WAV file is decoded in your device's temporary memory and cleared when you close or refresh the tab. No signup or file upload is required.",
  },
];

export default function KeyFinderPage() {
  return (
    <>
      <section
        aria-labelledby="key-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="key-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online Key Finder
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Estimate the musical key, relative scale, and 12-note pitch profile of any MP3 or WAV track—100% locally in your browser.
            </p>
          </div>

          <AudioAnalysisWorkbench mode="key" />
        </div>
      </section>

      <RelatedToolsSection excludeSlug="key-finder" />
      <FaqSection items={KEY_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
