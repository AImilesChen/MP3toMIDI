import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online Key Finder — Song Key, Camelot Wheel & Scale Notes",
  description:
    "Detect the musical key, Camelot harmonic mixing code, 7 scale notes, and 12-pitch chromagram of any MP3 or WAV song locally in your browser—100% free.",
  alternates: getAlternates("en", "/key-finder"),
};

const CAMELOT_TABLE = [
  { num: "1", minor: "1A · Ab Minor", major: "1B · B Major" },
  { num: "2", minor: "2A · Eb Minor", major: "2B · F# Major" },
  { num: "3", minor: "3A · Bb Minor", major: "3B · C# Major" },
  { num: "4", minor: "4A · F Minor", major: "4B · Ab Major" },
  { num: "5", minor: "5A · C Minor", major: "5B · Eb Major" },
  { num: "6", minor: "6A · G Minor", major: "6B · Bb Major" },
  { num: "7", minor: "7A · D Minor", major: "7B · F Major" },
  { num: "8", minor: "8A · A Minor", major: "8B · C Major" },
  { num: "9", minor: "9A · E Minor", major: "9B · G Major" },
  { num: "10", minor: "10A · B Minor", major: "10B · D Major" },
  { num: "11", minor: "11A · F# Minor", major: "11B · A Major" },
  { num: "12", minor: "12A · C# Minor", major: "12B · E Major" },
];

const KEY_FAQS: FaqItem[] = [
  {
    question: "How accurate is browser-based musical key detection?",
    lead: "It provides strong estimates on clear tonal music, while complex or modulating tracks may show multiple candidates.",
    body: "Our Key Finder computes a 12-pitch-class chromagram locally in your browser and correlates it against Krumhansl-Schmuckler major and minor profiles. We show the primary key, relative key, and second most likely candidate so you can confirm by ear.",
  },
  {
    question: "What is a Camelot code and how do DJs use it?",
    lead: "The Camelot Wheel labels all 24 musical keys from 1A to 12B so DJs can mix harmonically without clashing notes.",
    body: "Tracks with the same Camelot code, adjacent numbers (such as 8B to 9B or 7B), or the same number with A/B swapped (8B to 8A) share almost all the same notes and blend smoothly during transitions.",
  },
  {
    question: "What is a relative key, and why is it shown?",
    lead: "A relative major and minor key share the exact same seven scale notes (for example, C Major and A Minor).",
    body: "Because both keys use identical pitch classes, automated detectors occasionally rank the relative key right behind the primary key. Checking both helps you confirm the true tonal center of your track.",
  },
  {
    question: "What does the Semitones slider do in the Key Finder report?",
    lead: "It calculates the new musical key, Camelot code, and 7 scale notes when you transpose a song up or down.",
    body: "If a backing track is two semitones too high for your vocal range, slide Semitones to -2 to see the exact transposed key, compatible mixing keys, and updated scale notes immediately.",
  },
  {
    question: "Are my audio files uploaded to a server to find the key?",
    lead: "No, all pitch, chromagram, and key analysis runs 100% locally in your browser.",
    body: "Your MP3 or WAV file stays strictly inside your device's temporary memory and clears automatically when you refresh or close the tab. No signup or cloud upload is required.",
  },
];

export default function KeyFinderPage() {
  return (
    <>
      {/* Tool-First Hero */}
      <section
        aria-labelledby="key-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="key-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online Key Finder
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Detect musical key, Camelot harmonic mixing code, 7 scale notes, and 12-note chromagram—100% locally in your browser.
            </p>
          </div>

          <AudioAnalysisWorkbench mode="key" />
        </div>
      </section>

      {/* SEO Section 1: 3 Steps */}
      <section
        aria-labelledby="key-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Find the Key of a Song
          </span>
          <h2
            id="key-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Identify Any Track&apos;s Key &amp; Scale in 3 Steps
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Load an MP3 or WAV File
              </h3>
              <p className="text-sm text-ink-secondary">
                Drop your song or instrumental stem into the browser workbench—no upload queue and no account required.
              </p>
            </article>

            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Inspect Key, Scale &amp; Chromagram
              </h3>
              <p className="text-sm text-ink-secondary">
                See the primary major/minor key, Camelot code, 7 scale notes, and 12-pitch energy bars computed locally.
              </p>
            </article>

            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Transpose or Mix Harmonically
              </h3>
              <p className="text-sm text-ink-secondary">
                Use the Semitones slider to shift keys for vocal range, or use the compatible Camelot keys for smooth DJ transitions.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SEO Section 2: Camelot Wheel Quick Reference Table */}
      <section
        aria-labelledby="camelot-table-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Harmonic Mixing Reference
          </span>
          <h2
            id="camelot-table-heading"
            className="mb-3 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Camelot Wheel &amp; Relative Major / Minor Chart
          </h2>
          <p className="mb-8 max-w-[66ch] text-base text-ink-secondary">
            Every row below pairs a Major key (B) with its Relative Minor (A). Move one number up or down, or switch A and B on the same row, for clash-free harmonic transitions.
          </p>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3">Position</th>
                  <th className="px-5 py-3">Minor Key (A)</th>
                  <th className="px-5 py-3">Relative Major Key (B)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {CAMELOT_TABLE.map((row) => (
                  <tr key={row.num}>
                    <td className="px-5 py-2.5 font-mono font-semibold text-accent-hover">
                      #{row.num}
                    </td>
                    <td className="px-5 py-2.5 font-mono text-ink">{row.minor}</td>
                    <td className="px-5 py-2.5 font-mono text-ink">{row.major}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="key-finder" />
      <FaqSection items={KEY_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
