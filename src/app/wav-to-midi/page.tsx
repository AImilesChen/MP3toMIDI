import type { Metadata } from "next";
import { Workbench } from "@/components/tool/Workbench";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { HonestProofSection } from "@/components/sections/HonestProofSection";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free WAV to MIDI Converter Online — Local Browser Transcription",
  description:
    "Convert uncompressed WAV (PCM) recordings to playable MIDI files locally in your browser. Trim clips, inspect Piano Roll notes, and export .mid free.",
  alternates: { canonical: "/wav-to-midi" },
};

const WAV_FAQS: FaqItem[] = [
  {
    question: "Does WAV to MIDI give cleaner results than MP3?",
    lead: "Often yes, because WAV files avoid MP3 compression artifacts.",
    body: "Uncompressed PCM WAV recordings preserve clearer note transients and harmonics, especially on solo piano, acoustic guitar, and clean vocal takes. Our browser engine decodes WAV locally without shrinking or re-uploading your file.",
  },
  {
    question: "Which WAV formats are supported?",
    lead: "Standard uncompressed PCM WAV files (16-bit or 24-bit) work best.",
    body: "Your browser decodes the WAV file via Web Audio API and resamples the selected clip locally for note detection. Unusual proprietary WAV codecs may not decode in all browsers.",
  },
  {
    question: "What if my WAV file is large?",
    lead: "Use the built-in Audio Trimmer to convert one 15–120 second section at a time.",
    body: "Because uncompressed WAV files can be tens of megabytes and transcription runs in your browser memory, trimming to the exact phrase you need keeps conversion responsive.",
  },
];

export default function WavToMidiPage() {
  return (
    <>
      <section
        aria-labelledby="wav-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="wav-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free WAV to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Transcribe uncompressed PCM WAV recordings into playable .mid notes—trim clips and preview the Piano Roll locally.
            </p>
          </div>

          <Workbench
            pageId="wav-to-midi"
            acceptAttr=".wav,audio/wav,audio/x-wav,.mp3,audio/mpeg"
            formatLabel="WAV (PCM) · MP3 · Local 22.05 kHz resampling in browser"
            ctaLabel="Select WAV File to Convert"
          />
        </div>
      </section>

      <HowItWorksSection />
      <HonestProofSection />
      <RelatedToolsSection excludeSlug="wav-to-midi" />
      <FaqSection items={WAV_FAQS} />
      <FinalCtaSection />
    </>
  );
}
