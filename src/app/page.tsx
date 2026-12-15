import { Workbench } from "@/components/tool/Workbench";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { UseCasesSection } from "@/components/sections/UseCasesSection";
import { FeaturesBentoSection } from "@/components/sections/FeaturesBentoSection";
import { HonestProofSection } from "@/components/sections/HonestProofSection";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      {/* CRAP Aligned Tool-First Hero (Flush-Left Masthead + Full-Frame 1200px Workbench) */}
      <section
        aria-labelledby="hero-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-12 pt-7 sm:pb-16 sm:pt-10"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-[68ch]">
              <h1
                id="hero-heading"
                className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Free MP3 to MIDI Converter
              </h1>
              <p className="text-base text-ink-secondary">
                Upload MP3 or WAV, trim your clip, preview notes on a Piano Roll, and download a standard .mid file.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ink-secondary sm:text-sm lg:justify-end">
              <span className="inline-flex items-center gap-1.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                100% Free
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Unlimited
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                No Signup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Local in Browser
              </span>
            </div>
          </div>

          <Workbench pageId="home" />
        </div>
      </section>

      <HowItWorksSection />
      <UseCasesSection />
      <FeaturesBentoSection />
      <HonestProofSection />
      <RelatedToolsSection excludeSlug="mp3-to-midi" />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
