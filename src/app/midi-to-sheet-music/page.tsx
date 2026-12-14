import type { Metadata } from "next";
import { MidiToSheetWorkbench } from "@/components/tool/MidiToSheetWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online MIDI to Sheet Music — Grand Staff Preview & MusicXML",
  description:
    "Turn any .mid file into readable treble and bass staff sheet music locally in your browser. Zoom, listen, print to PDF, or export MusicXML for MuseScore.",
  alternates: { canonical: "/midi-to-sheet-music" },
};

const SHEET_FAQS: FaqItem[] = [
  {
    question: "Can I print the generated sheet music or open it in MuseScore?",
    lead: "Yes, you can print/save as PDF directly or export a standard .musicxml file.",
    body: "Click Download .musicxml to open and refine the score in free notation software like MuseScore (or Finale and Sibelius), or click Print / Save PDF to print the grand-staff preview directly from your browser.",
  },
  {
    question: "How are notes split between the treble and bass staves?",
    lead: "Notes at or above Middle C (C4) appear on the treble staff, and lower notes appear on the bass staff.",
    body: "Rhythms are quantized to an eighth-note grid in 4/4 time so music learners get a clean, readable practice draft. Complex polyrhythms or crossing piano hands can be polished further in MuseScore.",
  },
  {
    question: "Do I need an account or software install to preview MIDI as sheet music?",
    lead: "No, everything renders locally in your browser with zero uploads or signup.",
    body: "Drop any standard .mid file to inspect the treble and bass notation, play back the notes with our built-in synthesizer, and export your score immediately.",
  },
];

export default function MidiToSheetMusicPage() {
  return (
    <>
      <section
        aria-labelledby="sheet-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="sheet-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free MIDI to Sheet Music Viewer
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Preview any .mid file as readable treble and bass staff notation, listen along, print to PDF, or export MusicXML for MuseScore.
            </p>
          </div>

          <MidiToSheetWorkbench />
        </div>
      </section>

      <RelatedToolsSection excludeSlug="midi-to-sheet-music" />
      <FaqSection items={SHEET_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
