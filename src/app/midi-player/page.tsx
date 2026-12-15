import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { MidiPlayerWorkbench } from "@/components/tool/MidiPlayerWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online MIDI Player & Piano Roll Viewer — Play .mid in Browser",
  description:
    "Play .mid and .midi files right in your browser with a built-in synthesizer and visual Piano Roll. Inspect pitch, note timing, and melody—free with no DAW install.",
  alternates: getAlternates("en", "/midi-player"),
};

const MIDI_VS_AUDIO_TABLE = [
  {
    property: "What Is Stored Inside",
    midi: "Note instructions (pitch, timing, duration, velocity)",
    audio: "Recorded sound waveform (MP3 / WAV)",
  },
  {
    property: "Typical File Size",
    midi: "1 KB – 50 KB (tiny text-like event data)",
    audio: "3 MB – 40 MB per song",
  },
  {
    property: "How Playback Works",
    midi: "Requires a synthesizer or virtual instrument",
    audio: "Plays directly in any media player",
  },
  {
    property: "Can You Edit Notes / Change Instrument?",
    midi: "Yes — swap piano for strings, synth, or guitar anytime",
    audio: "No — instruments are baked into one waveform",
  },
];

const PLAYER_FAQS: FaqItem[] = [
  {
    question: "How does an online MIDI player generate sound in my browser?",
    lead: "It uses a built-in Web Audio synthesizer to turn MIDI note events into audible piano tones.",
    body: "Because .mid files only store pitch, timing, and velocity data—not recorded sound—our player synthesizes each note locally using Tone.js so you can check melodies immediately without installing a DAW.",
  },
  {
    question: "Why won't my phone or computer open a .mid file directly?",
    lead: "Most modern phones and default media players dropped built-in MIDI synthesizer support.",
    body: "Instead of downloading heavy music studio software just to check a 5 KB MIDI file, drop it into this browser MIDI Player to listen and inspect every note on the Piano Roll in seconds.",
  },
  {
    question: "Can I see the notes while the MIDI file plays?",
    lead: "Yes, the interactive Piano Roll displays every note and highlights active notes as the playhead moves.",
    body: "You can zoom in or out horizontally and hover or tap individual note blocks to inspect exact pitch names (like C4 or F#5), start times, and note durations.",
  },
  {
    question: "Are my MIDI files uploaded to a server when I play them?",
    lead: "No, your MIDI files are parsed and played 100% locally inside your browser.",
    body: "Nothing is transmitted or saved on our servers. Once you refresh or close the browser tab, your temporary MIDI data is cleared from memory immediately.",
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
              Play any .mid or .midi file right in your browser and inspect every note on a visual Piano Roll—no DAW or account needed.
            </p>
          </div>

          <MidiPlayerWorkbench />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="player-steps-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            How to Play MIDI Files Online
          </span>
          <h2
            id="player-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How to Use Our Online MIDI Player in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Drop Your .mid or .midi File
              </h3>
              <p className="text-sm text-ink-secondary">
                Choose any standard MIDI file from your computer or phone—parsed locally in milliseconds.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Press Play &amp; Adjust Volume
              </h3>
              <p className="text-sm text-ink-secondary">
                Hear the synthesized notes immediately through your speakers or headphones with instant stop/replay control.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Inspect Notes on the Piano Roll
              </h3>
              <p className="text-sm text-ink-secondary">
                Zoom horizontally and hover any note bar to read its pitch name, start second, and duration.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* MIDI vs Audio Table */}
      <section
        aria-labelledby="midi-audio-table-heading"
        className="overflow-hidden border-b border-hairline py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            MIDI Basics
          </span>
          <h2
            id="midi-audio-table-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Why You Need an Online MIDI Player (MIDI vs. MP3 / WAV)
          </h2>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Property</th>
                  <th className="px-5 py-3.5">MIDI File (.mid)</th>
                  <th className="px-5 py-3.5">Audio File (MP3 / WAV)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {MIDI_VS_AUDIO_TABLE.map((row) => (
                  <tr key={row.property}>
                    <td className="px-5 py-3.5 font-medium text-ink">{row.property}</td>
                    <td className="px-5 py-3.5 text-ink">{row.midi}</td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.audio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="midi-player" />
      <FaqSection items={PLAYER_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
