import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Mp3ToSheetWorkbench } from "@/components/tool/Mp3ToSheetWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free MP3 to Sheet Music Converter Online — PDF, MusicXML & MIDI",
  description:
    "Convert MP3, WAV, M4A, or microphone recordings directly into readable piano sheet music in your browser. 100% free, no signup, live playhead, PDF print, MusicXML & MIDI.",
  alternates: getAlternates("en", "/mp3-to-sheet-music"),
};

const SOURCE_PRESETS = [
  {
    source: "Solo Piano / Electric Piano",
    preset: "Balanced + Grand Staff (Treble & Bass)",
    tip: "Splits right and left hands automatically at Middle C (C4)",
  },
  {
    source: "Vocals, Flute, Violin, or Hummed Melody",
    preset: "Clean + Treble Clef Only",
    tip: "Hides stray low-frequency noise for a crisp single-line melody sheet",
  },
  {
    source: "Bass Guitar / Cello / Left-Hand Riff",
    preset: "Clean + Bass Clef Only",
    tip: "Focuses exclusively on lower-register bass notation",
  },
  {
    source: "Full Multi-Instrument Song (MP3)",
    preset: "Trim 15–60s chorus + Clean mode",
    tip: "Isolate a quiet solo section or vocal/piano stem first for cleanest notation",
  },
];

const MP3_SHEET_FAQS: FaqItem[] = [
  {
    question: "Can I convert an MP3 into printable piano sheet music PDF for free without signup?",
    lead: "Yes — MP3toMIDI.cc converts MP3 directly to interactive sheet music and clean PDF with zero paywalls or account signup.",
    body: "Unlike cloud transcription apps that lock exports after a 15-second preview, our local browser AI transcribes your selected clip and unlocks full PDF printing, MusicXML, SVG, and .mid downloads immediately.",
  },
  {
    question: "Why should I trim a 15–120 second section before converting MP3 to sheet music?",
    lead: "Shorter, focused phrases transcribe faster and produce much cleaner, easier-to-read sheet music.",
    body: "Use the built-in waveform trimmer to highlight a specific chorus, intro, or piano solo. Skipping drum intros or dense full-band choruses reduces stray notes on the staff.",
  },
  {
    question: "Can beginners show C D E or Do Re Mi note names on the generated sheet music?",
    lead: "Yes — switch Note Names to C D E or Do Re in the toolbar above the score.",
    body: "Note labels appear right next to every notehead on screen and stay visible when you print or save as PDF, making sight-reading practice much easier.",
  },
  {
    question: "Can I edit fingerings, dynamics, or lyrics in MuseScore, Sibelius, or Finale?",
    lead: "Yes — click Download .musicxml to export a standard MusicXML score.",
    body: "Open the .musicxml file directly in free MuseScore, Dorico, Sibelius, Finale, or Guitar Pro to polish rhythms, add fingerings, or re-arrange parts.",
  },
  {
    question: "Do I also get the MIDI (.mid) file when converting MP3 to sheet music?",
    lead: "Yes — every conversion includes one-click PDF, MusicXML, SVG, and standard .mid exports.",
    body: "You can print the sheet music for piano practice and drop the matching .mid file straight into FL Studio, Ableton Live, Logic Pro, or GarageBand.",
  },
];

export default function Mp3ToSheetMusicPage() {
  return (
    <>
      <section
        aria-labelledby="mp3-sheet-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="mp3-sheet-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online MP3 to Sheet Music Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Transcribe any MP3, WAV, M4A, or mic recording directly into interactive grand-staff sheet music—with live playhead, note names, clean PDF print, MusicXML, SVG, and MIDI.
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

          <Mp3ToSheetWorkbench />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="mp3-sheet-steps-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            01 / How It Works
          </span>
          <h2
            id="mp3-sheet-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Convert MP3 to Printable Sheet Music in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Drop MP3 / WAV or Record Mic",
                desc: "Load an audio clip or hum a melody locally, then trim the exact phrase you want to transcribe.",
              },
              {
                num: "02",
                title: "Choose Quality & Staff Layout",
                desc: "Pick Clean, Balanced, or Detailed AI transcription and Grand, Treble, or Bass staff notation.",
              },
              {
                num: "03",
                title: "Follow Live & Export PDF / MusicXML",
                desc: "Listen with the live playhead, toggle C D E or Do Re Mi labels, and export clean PDF, MusicXML, SVG, or .mid.",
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

      {/* Recommended Settings Table */}
      <section
        aria-labelledby="mp3-sheet-guide-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            02 / Best Settings by Instrument
          </span>
          <h2
            id="mp3-sheet-guide-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Recommended Presets for Clean MP3 to Sheet Music Results
          </h2>
          <div className="overflow-x-auto rounded-[16px] border border-hairline bg-surface">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase text-ink-muted">
                  <th className="px-5 py-3.5 font-semibold">Audio Source</th>
                  <th className="px-5 py-3.5 font-semibold">Recommended Preset</th>
                  <th className="px-5 py-3.5 font-semibold">Why It Works Best</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {SOURCE_PRESETS.map((row) => (
                  <tr key={row.source}>
                    <td className="px-5 py-3.5 font-semibold text-ink">{row.source}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-accent-hover">{row.preset}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="mp3-to-sheet-music" />
      <FaqSection items={MP3_SHEET_FAQS} />
      <FinalCtaSection />
    </>
  );
}
