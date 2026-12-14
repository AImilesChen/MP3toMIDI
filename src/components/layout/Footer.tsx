import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-subtle py-12 text-sm text-ink-secondary">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="64" height="64" rx="14" fill="#141312" />
                <rect x="12" y="25" width="4" height="14" rx="2" fill="#FBF9F5" opacity="0.55" />
                <rect x="19" y="17" width="4" height="30" rx="2" fill="#FBF9F5" opacity="0.85" />
                <rect x="26" y="22" width="4" height="20" rx="2" fill="#FBF9F5" />
                <rect x="36" y="17" width="16" height="6" rx="3" fill="#D94E1F" />
                <rect x="40" y="29" width="12" height="6" rx="3" fill="#FBF9F5" />
                <rect x="36" y="41" width="16" height="6" rx="3" fill="#D94E1F" />
              </svg>
              <span>
                MP3toMIDI<span className="text-accent">.cc</span>
              </span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-ink-secondary">
              MP3toMIDI.cc — Free, browser-based MP3 to MIDI converter. Local processing, no signup.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Tools
            </h4>
            <ul className="space-y-1">
              <li>
                <Link href="/" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  MP3 to MIDI
                </Link>
              </li>
              <li>
                <Link href="/wav-to-midi" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  WAV to MIDI
                </Link>
              </li>
              <li>
                <Link href="/audio-to-midi" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Audio to MIDI
                </Link>
              </li>
              <li>
                <Link href="/midi-player" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Online MIDI Player
                </Link>
              </li>
              <li>
                <Link href="/bpm-finder" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  BPM Finder
                </Link>
              </li>
              <li>
                <Link href="/key-finder" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Key Finder
                </Link>
              </li>
              <li>
                <Link href="/chord-detector" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Chord Detector
                </Link>
              </li>
              <li>
                <Link href="/midi-to-mp3" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  MIDI to MP3
                </Link>
              </li>
              <li>
                <Link href="/midi-to-sheet-music" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  MIDI to Sheet Music
                </Link>
              </li>
              <li>
                <Link href="/mp3-tag-editor" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  MP3 Tag Editor
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Legal &amp; Support
            </h4>
            <ul className="space-y-1">
              <li>
                <Link href="/about" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline">
                  Contact &amp; Copyright
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-1.5 border-t border-hairline pt-6 text-xs text-ink-muted">
          <p>
            © 2026 MP3toMIDI.cc. All rights reserved. Contact:{" "}
            <a href="mailto:support@mp3tomidi.cc" className="underline hover:text-ink">
              support@mp3tomidi.cc
            </a>
          </p>
          <p>
            All product names and trademarks (including Spotify, GarageBand, FL Studio, Logic, and Ableton) are the property of their respective owners. Use does not imply affiliation or endorsement.
          </p>
        </div>
      </div>
    </footer>
  );
}
