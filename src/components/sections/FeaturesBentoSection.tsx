export function FeaturesBentoSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          03 / Built for Checking Results
        </span>
        <h2
          id="features-heading"
          className="mb-10 max-w-[26ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          Everything You Need to Check Your MIDI Before Downloading
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          <article className="flex flex-col gap-3 rounded-[14px] border border-studio-border bg-studio p-7 text-studio-text md:col-span-4">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#36322E] bg-[#262320] text-accent" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold">
              Private Local Browser Processing
            </h3>
            <p className="text-[0.95rem] text-studio-muted">
              Your audio decodes and runs inside your own browser memory instead of uploading to a remote server. So your unreleased demos and personal recordings stay strictly on your device.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-[14px] border border-hairline bg-surface p-7 md:col-span-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-subtle text-accent-hover" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
                <line x1="8.12" y1="8.12" x2="12" y2="12" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold text-ink">
              Built-In Audio Trimmer
            </h3>
            <p className="text-[0.95rem] text-ink-secondary">
              Drag start and end handles to process only the 15-second hook or chorus you actually need. So your conversion finishes sooner and avoids wasting browser memory on long tracks.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-[14px] border border-hairline bg-surface p-7 md:col-span-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-subtle text-accent-hover" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold text-ink">
              Instant Built-In MIDI Player
            </h3>
            <p className="text-[0.95rem] text-ink-secondary">
              Listen to your converted notes with a browser synthesizer right on the results screen. So you catch missed notes immediately instead of discovering a broken file inside your DAW.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-[14px] border border-hairline bg-surface p-7 md:col-span-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-subtle text-accent-hover" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="3" y1="15" x2="21" y2="15" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold text-ink">
              Visual Piano Roll Preview
            </h3>
            <p className="text-[0.95rem] text-ink-secondary">
              Inspect pitch height, note starts, and note length on a clean horizontal piano grid. So you can spot the melody visually even if you cannot read traditional sheet music.
            </p>
          </article>

          <article className="flex flex-col gap-3 rounded-[14px] border border-hairline bg-surface p-7 md:col-span-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-subtle text-accent-hover" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold text-ink">
              Standard .mid File Export
            </h3>
            <p className="text-[0.95rem] text-ink-secondary">
              Export a standard, watermark-free .mid file named after your original audio clip. So you can drop it straight into GarageBand, FL Studio, Ableton, Logic, or Synthesia.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
