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
      {/* Unified Centered Hero + Full-Frame 1200px Studio Workbench */}
      <section
        aria-labelledby="hero-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-14 sm:pt-8"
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
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 100% Free
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Unlimited
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> No Signup
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Local in Browser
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
