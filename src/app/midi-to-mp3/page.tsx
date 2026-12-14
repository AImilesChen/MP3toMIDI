import type { Metadata } from "next";
import { MidiToMp3Workbench } from "@/components/tool/MidiToMp3Workbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online MIDI to MP3 Converter — Synthesize Locally in Browser",
  description:
    "Convert MIDI (.mid) files to playable MP3 and lossless WAV audio locally in your browser using a clean piano synthesizer—free with zero uploads.",
  alternates: { canonical: "/midi-to-mp3" },
};

const MIDI_TO_MP3_FAQS: FaqItem[] = [
  {
    question: "How does MIDI to MP3 conversion work in a web browser?",
    lead: "Our tool synthesizes every MIDI note into audio waveforms and encodes them into MP3 locally.",
    body: "Because MIDI files only store note instructions rather than recorded sound, converting MIDI to MP3 requires a synthesizer and an MP3 encoder. Both steps run directly inside your browser so you can listen and download .mp3 or .wav immediately.",
  },
  {
    question: "Why does the converted MP3 sound like a clean piano?",
    lead: "We use a lightweight built-in piano synthesizer so conversion works instantly without huge downloads.",
    body: "MIDI files do not bundle instrument recordings. If you want orchestral strings, acoustic guitars, or custom studio VST sounds, load your .mid file into a DAW like GarageBand, FL Studio, Logic, or Ableton.",
  },
  {
    question: "Are my MIDI files uploaded to a server during conversion?",
    lead: "No, synthesis and MP3 encoding happen 100% inside your own browser.",
    body: "Your .mid file and the rendered .mp3 / .wav audio never leave your device and are cleared from memory when you close or refresh the tab.",
  },
];

export default function MidiToMp3Page() {
  return (
    <>
      <section
        aria-labelledby="midi-mp3-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="midi-mp3-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free MIDI to MP3 Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Synthesize any .mid file into playable MP3 and lossless WAV audio right in your browser—free, fast, and private.
            </p>
          </div>

          <MidiToMp3Workbench />
        </div>
      </section>

      <RelatedToolsSection excludeSlug="midi-to-mp3" />
      <FaqSection items={MIDI_TO_MP3_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
