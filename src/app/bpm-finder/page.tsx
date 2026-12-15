import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online BPM Finder — Detect Song Tempo, Metronome & Tap Tempo",
  description:
    "Find the exact BPM (beats per minute) of any MP3 or WAV song locally in your browser. Includes precise tempo, half/double-time, metronome check, and Tap Tempo—100% free.",
  alternates: getAlternates("en", "/bpm-finder"),
};

const GENRE_BPM_TABLE = [
  { genre: "Lo-Fi / Ambient / Slow Ballads", range: "60 – 85 BPM", feel: "Largo / Adagio" },
  { genre: "Hip-Hop / Boom Bap / R&B", range: "85 – 105 BPM", feel: "Andante" },
  { genre: "Pop / Indie / Funk / Rock", range: "100 – 128 BPM", feel: "Moderato / Allegro" },
  { genre: "House / Techno / EDM", range: "120 – 135 BPM", feel: "Allegro" },
  { genre: "Trap / Halftime (or Double-Time)", range: "70 BPM (140 BPM)", feel: "Half / Double-Time" },
  { genre: "Drum & Bass / Running Cadence", range: "160 – 180 BPM", feel: "Vivace / Presto" },
];

const BPM_FAQS: FaqItem[] = [
  {
    question: "How does this online BPM Finder detect song tempo?",
    lead: "It analyzes onset energy peaks inside your browser to estimate beats per minute.",
    body: "Your MP3 or WAV audio is decoded locally via Web Audio API and scanned for rhythmic beat intervals between 60 and 180 BPM. Nothing is uploaded to a server, and you get precise tempo, half-time/double-time, and a live metronome click.",
  },
  {
    question: "Why might a song show half-time or double-time BPM?",
    lead: "Rhythmic patterns can often be counted at two valid pulse speeds (such as 70 BPM vs. 140 BPM).",
    body: "Tracks with sparse percussion, trap hi-hats, or acoustic ballads can produce ambiguous beat grids. Check the Half-Time and Double-Time row or use the built-in Tap Tempo button to pick the tempo that matches your DAW grid.",
  },
  {
    question: "How do I use the detected BPM with my converted MIDI file?",
    lead: "Set your DAW project tempo to the detected BPM before importing your .mid file.",
    body: "When you convert an MP3 to MIDI and drag it into GarageBand, FL Studio, Logic, or Ableton, matching the project BPM aligns your transcribed notes neatly to the measure bars for faster editing and quantization.",
  },
  {
    question: "Can I verify the BPM by ear right on this page?",
    lead: "Yes, use the built-in Metronome Click and Manual Tap Tempo controls right inside the report.",
    body: "Click Play BPM Click to hear a four-beat accented metronome at the detected tempo, or tap the Tap Beat Here button along with your track to double-check the exact groove manually.",
  },
  {
    question: "Does BPM Finder work on live recordings or classical piano?",
    lead: "It gives an approximate average, but tracks with rubato or tempo changes are harder to pin down.",
    body: "Automated BPM detection is most reliable on steady-tempo pop, electronic, hip-hop, and metronome-recorded tracks. Free-tempo solo pieces without clear percussive attacks will show a lower confidence estimate.",
  },
];

export default function BpmFinderPage() {
  return (
    <>
      {/* Tool-First Hero */}
      <section
        aria-labelledby="bpm-heading"
        className="overflow-hidden border-b border-hairline pb-10 pt-6 sm:pb-16 sm:pt-9"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="bpm-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online BPM Finder
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Detect song tempo (BPM), test it with a built-in metronome click, or verify by ear with Tap Tempo—100% locally in your browser.
            </p>
          </div>

          <AudioAnalysisWorkbench mode="bpm" />
        </div>
      </section>

      {/* SEO Section 1: 3 Steps */}
      <section
        aria-labelledby="bpm-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Find Song BPM
          </span>
          <h2
            id="bpm-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Find Any Song&apos;s Tempo in 3 Simple Steps
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Drop Your MP3 or WAV
              </h3>
              <p className="text-sm text-ink-secondary">
                Select any audio file from your device. Your browser decodes the track locally with zero server uploads.
              </p>
            </article>

            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Read Tempo &amp; Half/Double-Time
              </h3>
              <p className="text-sm text-ink-secondary">
                Get the rounded BPM, 1-decimal precise tempo, classical tempo marking, and half/double-time values instantly.
              </p>
            </article>

            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Verify With Metronome or Tap Tempo
              </h3>
              <p className="text-sm text-ink-secondary">
                Test the tempo with the built-in click track, adjust playback speed (0.5×–1.5×), or copy the full report to your DAW notes.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SEO Section 2: Genre BPM Reference Table */}
      <section
        aria-labelledby="bpm-table-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            Tempo Reference Guide
          </span>
          <h2
            id="bpm-table-heading"
            className="mb-3 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Common Song BPM Ranges by Music Genre
          </h2>
          <p className="mb-8 max-w-[64ch] text-base text-ink-secondary">
            Use this quick BPM reference chart to decide whether a detected tempo is normal-time, half-time, or double-time for your genre.
          </p>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Music Genre / Use Case</th>
                  <th className="px-5 py-3.5">Typical BPM Range</th>
                  <th className="px-5 py-3.5">Classical Marking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {GENRE_BPM_TABLE.map((row) => (
                  <tr key={row.genre}>
                    <td className="px-5 py-3.5 font-medium text-ink">{row.genre}</td>
                    <td className="px-5 py-3.5 font-mono font-semibold text-accent-hover">
                      {row.range}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.feel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SEO Section 3: Practical Use Cases */}
      <section
        aria-labelledby="bpm-uses-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2
            id="bpm-uses-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Why Musicians, DJs &amp; Creators Check Song BPM
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-base font-bold text-ink">
                Aligning MIDI in a DAW
              </h3>
              <p className="text-sm text-ink-secondary">
                Match your project tempo before dropping in a converted .mid file so bars, beats, and quantize grids line up cleanly.
              </p>
            </div>
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-base font-bold text-ink">
                DJ Beatmatching &amp; Sets
              </h3>
              <p className="text-sm text-ink-secondary">
                Group tracks with similar BPM and Camelot keys so transitions stay locked in tempo without awkward pitch stretching.
              </p>
            </div>
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-base font-bold text-ink">
                Slow-Down Instrument Practice
              </h3>
              <p className="text-sm text-ink-secondary">
                Drag the Speed slider down to 0.75× to practice fast piano or guitar passages while seeing the exact practice BPM.
              </p>
            </div>
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-2 font-display text-base font-bold text-ink">
                Running &amp; Video Edits
              </h3>
              <p className="text-sm text-ink-secondary">
                Build 170–180 BPM running playlists or match cut timing to the beat when editing reels and YouTube videos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="bpm-finder" />
      <FaqSection items={BPM_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
