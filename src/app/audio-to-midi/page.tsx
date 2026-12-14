import type { Metadata } from "next";
import { Workbench } from "@/components/tool/Workbench";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { UseCasesSection } from "@/components/sections/UseCasesSection";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Audio to MIDI Converter — Browser-Based & Private",
  description:
    "Convert supported audio files (MP3 and WAV) to MIDI right in your browser. Trim your recording, play back notes, inspect the Piano Roll, and download .mid.",
  alternates: { canonical: "/audio-to-midi" },
};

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
              Convert supported MP3 and WAV recordings to standard MIDI files locally in your browser—no uploads or signup.
            </p>
          </div>

          <Workbench
            pageId="audio-to-midi"
            formatLabel="Currently verified: MP3 & WAV (PCM) · Processed locally"
            ctaLabel="Select Audio File to Convert"
          />
        </div>
      </section>

      <HowItWorksSection />
      <UseCasesSection />
      <RelatedToolsSection excludeSlug="audio-to-midi" />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
