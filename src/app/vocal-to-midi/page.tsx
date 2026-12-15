import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { VocalToMidiWorkbench } from "@/components/tool/VocalToMidiWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Vocal to MIDI Converter Online — Sing or Hum to MIDI",
  description:
    "Turn singing, humming, acapella, or M4A Voice Memos into clean monophonic MIDI (.mid) in your browser. Includes Monophonic Lock, Breath Filter, Vocal Range, and Transpose. 100% free.",
  alternates: getAlternates("en", "/vocal-to-midi"),
};

const VOCAL_COMPARISON_ROWS = [
  {
    feature: "Monophonic Melody Lock",
    vocal: "Removes overlapping harmonic ghost notes so only one clean melody note plays at a time",
    generic: "Often outputs stacked accidental chords from vocal overtones",
  },
  {
    feature: "Breath & Sibilant Blip Filter",
    vocal: "Strips ultra-short 80ms / 140ms breath and consonant artifacts live",
    generic: "Leaves tiny stray dots before and after vocal phrases",
  },
  {
    feature: "Vocal Range Preset",
    vocal: "Filters to All (E2–C6), Male (E2–G4), or Female (F3–C6) range",
    generic: "Captures low room rumble and high-frequency noise",
  },
  {
    feature: "Instant Transpose (±12 st)",
    vocal: "Shift hummed melodies by semitones or a full octave before exporting .mid",
    generic: "Requires transposing manually inside a DAW",
  },
];

const VOCAL_FAQS: FaqItem[] = [
  {
    question: "Can I just hum or whistle into my microphone to create a MIDI melody?",
    lead: "Yes — click Start Recording, hum or sing your melody, and convert it to .mid right in your browser.",
    body: "You don't need to play piano or know music theory. Humming a clear single-note melody in a quiet room gives you an instant .mid clip you can drop onto any synth, piano, or guitar track in your DAW.",
  },
  {
    question: "Why does Vocal to MIDI include Monophonic Lock and a Breath Filter?",
    lead: "Human voices sing one note at a time, but breaths, consonants, and overtones can trigger stray MIDI dots.",
    body: "Monophonic Lock keeps only the strongest main melody note at every moment, while the 80ms / 140ms Breath Filter cleans up short inhalation blips—all updating live without re-running the transcription.",
  },
  {
    question: "Can I upload iPhone Voice Memos (.m4a) or acapella vocal stems?",
    lead: "Yes — drag and drop .m4a, .mp3, .wav, .flac, or .ogg vocal recordings directly.",
    body: "Everything decodes and processes 100% locally in your browser with zero server uploads, keeping unreleased vocal demos completely private.",
  },
  {
    question: "What is the difference between the Male, Female, and All Vocal range presets?",
    lead: "Each preset filters out notes outside that voice register to prevent low rumble or high overtone noise.",
    body: "Choose Male (E2–G4) for baritone/tenor singing, Female (F3–C6) for alto/soprano melodies, or All (E2–C6) for wide vocal ranges and whistling.",
  },
  {
    question: "How do I turn my hummed vocal MIDI into a synth, piano, or guitar in my DAW?",
    lead: "Download the .mid file and drag it onto any MIDI/Software Instrument track in FL Studio, Ableton Live, Logic Pro, or GarageBand.",
    body: "Because MIDI is pure note data, you can assign any virtual instrument, quantize the rhythm to 1/8 or 1/16, or open it in our MIDI to Sheet Music tool to print lead sheets.",
  },
];

export default function VocalToMidiPage() {
  return (
    <>
      <section
        aria-labelledby="vocal-midi-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="vocal-midi-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online Vocal to MIDI &amp; Hum to MIDI Converter
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Sing or hum into your mic—or drop an acapella or M4A Voice Memo—to extract a clean monophonic MIDI (.mid) melody locally in your browser with Monophonic Lock, Breath Filter, and Transpose.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 100% Free
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Monophonic Cleanup
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> No Signup
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> Local in Browser
              </span>
            </div>
          </div>

          <VocalToMidiWorkbench />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="vocal-steps-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            01 / Sing or Hum to MIDI
          </span>
          <h2
            id="vocal-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Turn Vocals or Humming into Clean MIDI in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Record Your Voice or Drop a Voice Memo",
                desc: "Hum directly into your browser mic or drop an MP3, WAV, or iPhone M4A vocal recording, then trim the phrase.",
              },
              {
                num: "02",
                title: "Clean Up Breath Noise & Lock Monophonic",
                desc: "Keep Monophonic Lock on to strip harmonic ghost notes, dial in the 80ms/140ms Breath Filter, and transpose ±12 semitones live.",
              },
              {
                num: "03",
                title: "Preview & Export Standard .mid for Your DAW",
                desc: "Listen back on the Piano Roll and download a clean .mid melody ready for FL Studio, Ableton Live, Logic Pro, or GarageBand.",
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

      {/* Vocal Cleanup vs Generic Comparison Table */}
      <section
        aria-labelledby="vocal-compare-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            02 / Built for Singing &amp; Humming
          </span>
          <h2
            id="vocal-compare-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Monophonic Vocal MIDI vs Generic Audio-to-MIDI
          </h2>
          <div className="overflow-x-auto rounded-[16px] border border-hairline bg-surface">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase text-ink-muted">
                  <th className="px-5 py-3.5 font-semibold">Feature</th>
                  <th className="px-5 py-3.5 font-semibold text-accent-hover">Vocal to MIDI (Ours)</th>
                  <th className="px-5 py-3.5 font-semibold">Generic Polyphonic Converter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {VOCAL_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-5 py-3.5 font-semibold text-ink">{row.feature}</td>
                    <td className="px-5 py-3.5 text-ink">{row.vocal}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.generic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="vocal-to-midi" />
      <FaqSection items={VOCAL_FAQS} />
      <FinalCtaSection />
    </>
  );
}
