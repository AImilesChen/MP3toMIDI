export function UseCasesSection() {
  const cases = [
    {
      title: "Piano Learners",
      before:
        "You replay a 15-second piano passage twenty times by ear and still miss the left-hand notes.",
      after:
        "In under a minute, you see each note laid out on a Piano Roll and hear it back at your own pace.",
      bridge: "Trim the tricky bar, convert it locally, and practice with visual notes.",
    },
    {
      title: "Songwriters & Vocalists",
      before:
        "A melody hits you on a walk, so you hum a voice memo—and never turn it into a playable DAW track.",
      after:
        "You drop that voice memo into your browser and export a .mid rough draft ready for your synth or piano plugin.",
      bridge: "Capture raw vocal ideas as MIDI without touching a keyboard.",
    },
    {
      title: "Guitarists & Solo Musicians",
      before:
        "You record a solo riff on your phone, then waste an hour manually clicking notes into a DAW grid.",
      after:
        "You isolate the riff with the built-in trimmer and get a starting note layout you can tweak in minutes.",
      bridge: "Turn clean solo recordings into editable MIDI drafts right away.",
    },
    {
      title: "Music Students & Hobby Creators",
      before:
        "You want to study a melody's pitch, tempo, and key without installing bloated desktop studio software.",
      after:
        "You open one browser tab, inspect the Piano Roll, and review every detected note alongside your MIDI file.",
      bridge: "Study melodies and build musical drafts in one lightweight browser tab.",
    },
  ];

  return (
    <section
      id="use-cases"
      aria-labelledby="usecases-heading"
      className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          02 / Use Cases
        </span>
        <h2
          id="usecases-heading"
          className="mb-10 max-w-[24ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          Who Uses MP3toMIDI.cc
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-4 rounded-[14px] border border-hairline bg-surface p-7 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-ink">
                {item.title}
              </h3>

              <div className="grid grid-cols-[64px_1fr] items-baseline gap-3 text-[0.9375rem]">
                <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-ink-muted">
                  Before
                </span>
                <p className="text-ink-secondary">{item.before}</p>
              </div>

              <div className="grid grid-cols-[64px_1fr] items-baseline gap-3 text-[0.9375rem]">
                <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-ink-muted">
                  After
                </span>
                <p className="text-ink-secondary">{item.after}</p>
              </div>

              <p className="mt-auto border-t border-hairline pt-4 text-[0.95rem] font-semibold text-ink">
                {item.bridge}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
