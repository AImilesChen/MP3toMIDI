import type { Metadata } from "next";
import { MidiPlayerWorkbench } from "@/components/tool/MidiPlayerWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Online MIDI Player & Piano Roll Viewer — Free in Browser",
  description:
    "Play .mid and .midi files right in your browser with a built-in synthesizer and visual Piano Roll. Free, private, and requires no DAW installation.",
  alternates: { canonical: "/midi-player" },
};

const PLAYER_FAQS: FaqItem[] = [
  {
    question: "How does an online MIDI player generate sound?",
    lead: "It uses a browser-based synthesizer to turn MIDI note events into audio.",
    body: "Because .mid files only store pitch, timing, and velocity data (not recorded audio), our player synthesizes each note locally via Web Audio so you can check melodies immediately without installing a DAW.",
  },
  {
    question: "Are my MIDI files uploaded to a server?",
    lead: "No, your MIDI files are parsed and played 100% locally in your browser.",
    body: "Nothing is transmitted or saved on our servers. Once you refresh or close the page, the MIDI data is cleared from browser memory.",
  },
];

export default function MidiPlayerPage() {
  return (
    <>
      <section
        aria-labelledby="player-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="player-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online MIDI Player
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Play any .mid file in your browser and inspect every note on a visual Piano Roll—no DAW or account needed.
            </p>
          </div>

          <MidiPlayerWorkbench />
        </div>
      </section>

      <RelatedToolsSection excludeSlug="midi-player" />
      <FaqSection items={PLAYER_FAQS} />
    </>
  );
}
