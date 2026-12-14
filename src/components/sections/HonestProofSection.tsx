export function HonestProofSection() {
  const metrics = [
    {
      accent: "$0",
      label: "Free",
      desc: "Convert, preview, and download standard .mid files with zero paywalls.",
    },
    {
      accent: "0",
      label: "Uploads",
      desc: "Audio stays in your browser RAM and clears the moment you close the tab.",
    },
    {
      accent: "0",
      label: "Accounts",
      desc: "Open the page, drop your file, and download without sharing an email.",
    },
    {
      accent: "Open",
      label: "AI",
      desc: "Powered by open-source pitch detection running right inside your browser.",
    },
  ];

  return (
    <section
      aria-labelledby="proof-heading"
      className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          04 / Transparent by Design
        </span>
        <h2
          id="proof-heading"
          className="mb-10 max-w-[24ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          Built for Honest, Everyday Transcription
        </h2>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-[14px] border border-hairline bg-surface p-6"
            >
              <div className="mb-1.5 font-display text-3xl font-bold text-ink">
                <span className="text-accent">{m.accent}</span> {m.label}
              </div>
              <p className="text-sm text-ink-secondary">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[14px] border border-[#BBF7D0] bg-success-tint p-6 sm:p-7">
            <h3 className="mb-2 font-display text-lg font-bold text-success">
              Best Results
            </h3>
            <p className="text-[0.9375rem] text-ink">
              Solo piano, clean guitar, solo vocals/humming, and isolated instrument stems.
            </p>
          </div>

          <div className="rounded-[14px] border border-[#FDE68A] bg-amber-tint p-6 sm:p-7">
            <h3 className="mb-2 font-display text-lg font-bold text-amber">
              Known Limits
            </h3>
            <p className="text-[0.9375rem] text-ink">
              Dense full-band pop songs with drums, heavy reverb, or overlapping instruments will produce extra or missed notes. Trim to a cleaner section for noticeably better results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
