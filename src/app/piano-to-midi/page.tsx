import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { PianoToMidiWorkbench } from "@/components/tool/PianoToMidiWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Piano to MIDI Converter Online — Dual-Hand Split for Synthesia",
  description:
    "Convert solo piano MP3, WAV, M4A, or mic recordings into 2-track left/right hand MIDI (.mid) for Synthesia, MuseScore, and DAWs. 100% free, no signup, local in browser.",
  alternates: getAlternates("en", "/piano-to-midi"),
};

const COMPARISON_ROWS = [
  {
    feature: "Synthesia Falling Notes",
    dual: "Auto-colors Right Hand (Track 1) and Left Hand (Track 2) separately",
    single: "All notes appear as one color with no hand separation",
  },
  {
    feature: "Adjustable Split Point",
    dual: "Switch G3, Middle C (C4), or E4 live without re-running AI",
    single: "No hand-split control",
  },
  {
    feature: "Practice Playback",
    dual: "Solo Right Hand or Left Hand at 0.5×–1× speed in browser",
    single: "Plays all notes together only",
  },
  {
    feature: "Piano Range & Velocity",
    dual: "Filtered to 88-key range (A0–C8) with full touch dynamics (velocity)",
    single: "General multi-instrument range",
  },
];

const PIANO_FAQS: FaqItem[] = [
  {
    question: "Will the exported 2-track MIDI automatically split Left and Right hands in Synthesia?",
    lead: "Yes — Download 2-Track .mid writes separate Right Hand (Track 1) and Left Hand (Track 2) MIDI tracks.",
    body: "When you import the file into Synthesia, Flowkey, or MuseScore, right-hand and left-hand notes automatically appear in two distinct colors so you can practice one hand at a time.",
  },
  {
    question: "How should I choose the Hand Split Point (G3, C4, or E4)?",
    lead: "Start with Middle C (C4), then adjust live while watching the color-coded Piano Roll.",
    body: "Use G3 for songs with high left-hand chords or bass lines played lower on the keyboard, or E4 when the left hand plays mid-register arpeggios. Changing the split point updates the colors and export tracks instantly without re-transcribing.",
  },
  {
    question: "Does Piano to MIDI preserve note velocity (touch dynamics)?",
    lead: "Yes — every detected piano note keeps its measured velocity and duration.",
    body: "Soft accompaniment notes and accented melodies retain their expressive volume differences when opened in Synthesia, Pianoteq, GarageBand, FL Studio, or Logic Pro.",
  },
  {
    question: "Which piano recordings transcribe most accurately?",
    lead: "Clean solo digital piano or dry acoustic piano recordings give the highest accuracy.",
    body: "Heavy sustain pedal resonance or room reverb can create extra short notes—if you see stray notes on the Piano Roll, switch Quality from Balanced to Clean and trim to a 15–120 second phrase.",
  },
  {
    question: "Can I turn my piano recording directly into printable piano sheet music?",
    lead: "Yes — use our MP3 to Sheet Music tool or open your downloaded .mid in MIDI to Sheet Music.",
    body: "Both tools run 100% locally in your browser with free clean PDF printing and MusicXML export for MuseScore.",
  },
];

export default function PianoToMidiPage() {
  return (
    <>
      <section
        aria-labelledby="piano-midi-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="piano-midi-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online Piano to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Transcribe solo piano MP3, WAV, or mic recordings into 2-track Left/Right Hand MIDI (.mid) for Synthesia and DAWs—with dual-color Piano Roll, adjustable split point, and hand-solo playback.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 100% Free
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 2-Track Synthesia Split
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> No Signup
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Local in Browser
              </span>
            </div>
          </div>

          <PianoToMidiWorkbench />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="piano-steps-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            01 / Piano Transcription Workflow
          </span>
          <h2
            id="piano-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Convert Piano Audio to Dual-Hand MIDI in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Load Piano Audio or Record Live",
                desc: "Drop an MP3, WAV, or M4A piano clip—or record your piano directly with a mic—and trim the phrase you want.",
              },
              {
                num: "02",
                title: "Adjust Hand Split & Solo Either Hand",
                desc: "See Right Hand (orange) and Left Hand (blue) notes on the Piano Roll. Switch G3, C4, or E4 split point live and practice at 0.5×–1× speed.",
              },
              {
                num: "03",
                title: "Export 2-Track .mid for Synthesia or DAW",
                desc: "Download a standard 2-track SMF .mid file ready for Synthesia falling notes, MuseScore, FL Studio, or Logic Pro.",
              },
            ].map((step) => (
              <article
                key={step.num}
                className="rounded-[14px] border border-hairline bg-surface p-6"
              >
                <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  Step {step.num}
                </span>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-secondary">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dual-Track vs Single-Track Table */}
      <section
        aria-labelledby="piano-compare-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            02 / Built for Pianists & Synthesia
          </span>
          <h2
            id="piano-compare-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Dual-Hand Piano MIDI vs Generic Single-Track MIDI
          </h2>
          <div className="overflow-x-auto rounded-[16px] border border-hairline bg-surface">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase text-ink-muted">
                  <th className="px-5 py-3.5 font-semibold">Feature</th>
                  <th className="px-5 py-3.5 font-semibold text-accent-hover">2-Track Piano MIDI (Ours)</th>
                  <th className="px-5 py-3.5 font-semibold">Generic Single-Track MIDI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-5 py-3.5 font-semibold text-ink">{row.feature}</td>
                    <td className="px-5 py-3.5 text-ink">{row.dual}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.single}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="piano-to-midi" />
      <FaqSection items={PIANO_FAQS} />
      <FinalCtaSection />
    </>
  );
}
