import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for MP3toMIDI.cc including acceptable use, audio copyright responsibility, and AI transcription accuracy disclaimer.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-[780px] px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="mb-3 font-display text-3xl font-bold text-ink sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mb-10 font-mono text-xs text-ink-muted">
        Last Updated: December 14, 2026
      </p>

      <div className="space-y-8 text-[0.96875rem] leading-relaxed text-ink-secondary">
        <p>
          By accessing or using <strong className="text-ink">MP3toMIDI.cc</strong> (&ldquo;the Service&rdquo;), you agree to be bound by these Terms of Service. If you do not agree to these Terms, please do not use the Service.
        </p>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">1. Description of Service</h2>
          <p>
            MP3toMIDI.cc provides free, browser-based audio analysis and conversion tools—including MP3 to MIDI, WAV to MIDI, Audio to MIDI, audio trimming, MIDI playback, and Piano Roll preview. Audio conversion runs locally in your web browser using open-source software and machine learning models.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">2. Acceptable Use &amp; Restrictions</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Do not use the Service for any unlawful purpose or in violation of applicable law.</li>
            <li>Do not infringe upon the copyrights, trademarks, or other intellectual property rights of third parties.</li>
            <li>Do not attempt to disrupt, overload, scrape, reverse-engineer, or bypass technical limits or security protections.</li>
            <li>Do not misrepresent the Service as affiliated with, endorsed by, or officially operated by any third-party brand (including Spotify or The MIDI Association).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">3. Audio Copyright &amp; User Responsibility</h2>
          <p>
            You are solely responsible for the audio files you select and process through the Service. By using the Service, you represent and warrant that you own the necessary rights, licenses, or legal permissions to process the source audio.
          </p>
          <p>
            We do not host, distribute, or provide downloads of copyrighted commercial music, and we do not provide tools to download or rip audio from YouTube, Spotify, or other third-party streaming platforms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">4. AI Transcription Accuracy &amp; Output Rights</h2>
          <p>
            Our tools use automated open-source audio transcription models. <strong className="text-ink">Automated note, pitch, and timing recognition is approximate and may contain missed notes, wrong pitches, or timing errors</strong>, particularly on complex multi-instrument or noisy recordings.
          </p>
          <p>
            You may use the generated MIDI files for personal or commercial purposes subject to your rights in the original source audio and applicable copyright law. <strong className="text-ink">AI-transcribed or AI-generated output may not be eligible for copyright protection in all jurisdictions</strong>, and converting a copyrighted recording into MIDI does not grant you rights to the underlying musical composition.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">5. Disclaimer of Warranties (&ldquo;AS IS&rdquo;)</h2>
          <p className="uppercase">
            THE SERVICE IS PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR NON-INFRINGEMENT.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">6. Limitation of Liability</h2>
          <p className="uppercase">
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, MP3TOMIDI.CC SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICE.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">7. Contact</h2>
          <p>
            For questions regarding these Terms or copyright inquiries, please contact{" "}
            <a href="mailto:support@mp3tomidi.cc" className="font-medium text-accent-hover underline">
              support@mp3tomidi.cc
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
