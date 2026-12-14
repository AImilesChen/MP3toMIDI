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
      {/* Tool-First Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="hero-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free MP3 to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Upload MP3 or WAV, trim your clip, preview notes on a Piano Roll, and download a standard .mid file.
            </p>
          </div>

          <Workbench pageId="home" />

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              No signup required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              No server uploads
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-success" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Standard .mid download
            </span>
          </div>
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
