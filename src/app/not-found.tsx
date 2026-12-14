import Link from "next/link";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto flex w-full max-w-[780px] flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28"
    >
      <span className="mb-4 inline-block rounded-md bg-accent-tint px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
        Error 404
      </span>

      <h1
        id="not-found-heading"
        className="mb-3 font-display text-3xl font-bold text-ink sm:text-5xl"
      >
        Page Not Found
      </h1>

      <p className="mb-8 max-w-[46ch] text-base text-ink-secondary">
        The page you requested does not exist or may have moved. Jump straight back to the free browser-based converter below.
      </p>

      <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
        >
          Back to MP3 to MIDI Converter
        </Link>
        <Link
          href="/midi-player"
          className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg border border-hairline bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-subtle sm:w-auto"
        >
          Open Online MIDI Player
        </Link>
      </div>
    </section>
  );
}
