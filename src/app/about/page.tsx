import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MP3toMIDI.cc",
  description:
    "Learn who builds MP3toMIDI.cc, how our 100% browser-local audio-to-MIDI engine works, and our commitment to privacy and open-source music tools.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-[780px] px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="mb-3 font-display text-3xl font-bold text-ink sm:text-4xl">
        About MP3toMIDI.cc
      </h1>
      <p className="mb-10 text-base text-ink-secondary">
        A free, privacy-first suite of browser-based audio and MIDI utilities built for piano learners, guitarists, songwriters, and hobby musicians.
      </p>

      <div className="space-y-8 text-[0.96875rem] leading-relaxed text-ink-secondary">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">
            Why We Built MP3toMIDI.cc
          </h2>
          <p>
            Most online MP3-to-MIDI websites force you to upload personal recordings to unknown servers, lock downloads behind signup walls, or hand you broken MIDI files with no way to preview the notes first.
          </p>
          <p>
            <strong className="text-ink">MP3toMIDI.cc</strong> takes a different approach: every core tool—from MP3/WAV-to-MIDI transcription and audio trimming to Piano Roll preview, BPM/Key/Chord analysis, MIDI-to-MP3 rendering, and grand-staff sheet music—runs <strong className="text-ink">100% locally inside your web browser</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">
            How the Technology Works
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Open-Source Pitch Detection:</strong> Powered by Spotify&apos;s open-source Basic Pitch neural model (Apache-2.0) running locally via TensorFlow.js in your browser.
            </li>
            <li>
              <strong className="text-ink">Local DSP Audio Analysis:</strong> Tempo (BPM), musical key (Camelot &amp; chromagram), and triad chord timelines are computed directly on your device using Web Audio API.
            </li>
            <li>
              <strong className="text-ink">Zero Server Uploads:</strong> Your MP3, WAV, and MIDI files stay in your browser&apos;s temporary memory and disappear the moment you close or refresh the tab.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">
            Open Source &amp; Publisher Information
          </h2>
          <p>
            MP3toMIDI.cc is independently developed and maintained as an open web project. You can inspect our public source code on GitHub or reach out directly with bug reports, feature ideas, or copyright inquiries:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">GitHub Repository:</strong>{" "}
              <a
                href="https://github.com/AImilesChen/MP3toMIDI"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-hover underline"
              >
                github.com/AImilesChen/MP3toMIDI
              </a>
            </li>
            <li>
              <strong className="text-ink">Support Email:</strong>{" "}
              <a
                href="mailto:support@mp3tomidi.cc"
                className="font-medium text-accent-hover underline"
              >
                support@mp3tomidi.cc
              </a>
            </li>
            <li>
              <strong className="text-ink">Policies:</strong>{" "}
              <Link href="/privacy" className="underline hover:text-ink">
                Privacy Policy
              </Link>{" "}
              ·{" "}
              <Link href="/cookie-policy" className="underline hover:text-ink">
                Cookie Policy
              </Link>{" "}
              ·{" "}
              <Link href="/terms" className="underline hover:text-ink">
                Terms of Service
              </Link>{" "}
              ·{" "}
              <Link href="/contact" className="underline hover:text-ink">
                Contact
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
