import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { MidiToSheetWorkbench } from "@/components/tool/MidiToSheetWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online MIDI to Sheet Music — Grand Staff Preview & MusicXML",
  description:
    "Turn any .mid file into readable treble and bass staff sheet music locally in your browser. Zoom, listen, print to PDF, or export MusicXML for MuseScore.",
  alternates: getAlternates("en", "/midi-to-sheet-music"),
};

const NOTATION_GUIDE = [
  {
    element: "Treble Clef (𝄞)",
    rule: "Middle C (C4 / MIDI 60) and higher notes",
    tip: "Usually played with the right hand on piano",
  },
  {
    element: "Bass Clef (𝄢)",
    rule: "Notes below Middle C (B3 / MIDI 59 and lower)",
    tip: "Usually played with the left hand on piano",
  },
  {
    element: "Rhythm Quantization",
    rule: "4/4 time signature snapped to eighth-note grid",
    tip: "Keeps learning drafts clean and easy to sight-read",
  },
  {
    element: "MusicXML Export (.musicxml)",
    rule: "Standard MusicXML 3.1 grand-staff file",
    tip: "Open in free MuseScore to add dynamics, lyrics, or custom layouts",
  },
];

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
    question: "Can I convert an MP3 song directly into sheet music?",
    lead: "Yes — convert your MP3 to MIDI on our homepage first, then open that .mid file right here.",
    body: "Start with MP3 to MIDI to transcribe your solo piano or vocal clip into a .mid file, then drop the .mid file into MIDI to Sheet Music to read the grand staff or export MusicXML.",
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

      {/* 3 Steps */}
      <section
        aria-labelledby="sheet-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Turn MIDI Into Sheet Music
          </span>
          <h2
            id="sheet-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How to Convert MIDI to Sheet Music Online in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Drop Your .mid File
              </h3>
              <p className="text-sm text-ink-secondary">
                Upload any MIDI file (including files transcribed with our MP3 to MIDI tool)—rendered locally on ivory score paper.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Zoom &amp; Listen While Reading
              </h3>
              <p className="text-sm text-ink-secondary">
                Adjust sheet zoom (75%–150%) and press Play to hear the melody while following the treble and bass staves.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Print PDF or Open in MuseScore
              </h3>
              <p className="text-sm text-ink-secondary">
                Click Print / Save PDF for immediate practice sheets, or export .musicxml for full engraving in MuseScore.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Notation & Staff Guide Table */}
      <section
        aria-labelledby="sheet-guide-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Notation Reference
          </span>
          <h2
            id="sheet-guide-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How MIDI to Sheet Music Grand-Staff Splitting &amp; MusicXML Work
          </h2>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Score Element</th>
                  <th className="px-5 py-3.5">How It Is Mapped</th>
                  <th className="px-5 py-3.5">Practice Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {NOTATION_GUIDE.map((row) => (
                  <tr key={row.element}>
                    <td className="px-5 py-3.5 font-medium text-ink">{row.element}</td>
                    <td className="px-5 py-3.5 text-ink">{row.rule}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="midi-to-sheet-music" />
      <FaqSection items={SHEET_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
