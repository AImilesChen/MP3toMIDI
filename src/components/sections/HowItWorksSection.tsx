export function HowItWorksSection() {
  const steps = [
    {
      num: "STEP 01",
      title: "Drop and Trim Your Audio",
      desc: "Upload an MP3 or WAV clip and drag the handles to select the exact melody you want to transcribe.",
    },
    {
      num: "STEP 02",
      title: "Run Local Note Detection",
      desc: "Click convert to transcribe notes directly inside your browser using an open-source model—no account or server queue.",
    },
    {
      num: "STEP 03",
      title: "Preview and Download MIDI",
      desc: "Play back the synthesized notes, inspect the Piano Roll, and save a clean .mid file to your device.",
    },
  ];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          01 / How It Works
        </span>
        <h2
          id="how-heading"
          className="mb-10 max-w-[24ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          Convert Audio to MIDI in 3 Simple Steps
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.num}
              className="flex flex-col gap-3 rounded-[14px] border border-hairline bg-surface p-7"
            >
              <span className="w-fit rounded-md bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                {step.num}
              </span>
              <h3 className="font-display text-xl font-bold text-ink">
                {step.title}
              </h3>
              <p className="text-[0.96875rem] text-ink-secondary">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
