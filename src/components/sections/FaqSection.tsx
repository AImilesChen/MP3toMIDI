import type { Locale } from "@/i18n/config";

export interface FaqItem {
  question: string;
  lead: string;
  body: string;
}

export const HOME_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is MP3toMIDI.cc really free, or is there a hidden paywall?",
    lead: "Yes, the core MP3 to MIDI converter is 100% free.",
    body: "You can upload supported audio, trim your clip, preview the Piano Roll, listen in the MIDI player, and download standard .mid files without creating an account or entering a credit card. No watermarks are added to your exports.",
  },
  {
    question: "Are my audio files uploaded to your servers?",
    lead: "No, your audio files never leave your device.",
    body: "Decoding, trimming, and note transcription all run locally inside your browser using Web Audio API and an open-source model. When you refresh or close the browser tab, your temporary audio and MIDI data are cleared from memory immediately.",
  },
  {
    question: "How accurate is MP3 to MIDI conversion on full songs?",
    lead: "It works best on solo instruments and clean vocals, not dense full-band mixes.",
    body: "Automated pitch detection can accurately draft solo piano, acoustic guitar, or humming, while complex songs with drums and heavy reverb may include missed or extra notes. Trimming to a single cleaner phrase gives you much better results.",
  },
  {
    question: "Which audio formats and file lengths work best?",
    lead: "Standard MP3 and uncompressed WAV files work best right now.",
    body: "Because transcription runs on your own device's memory, clips between 15 seconds and 2 minutes process smoothly on most desktop browsers. If you have a long song, use the built-in Audio Trimmer to convert one section at a time.",
  },
  {
    question: "Why does the MIDI preview sound different from my original MP3?",
    lead: "A MIDI file stores note instructions, not actual recorded sound.",
    body: "Your MP3 contains real instrument tones and room acoustics, whereas MIDI only saves pitch, timing, and duration. Our browser player uses a simple synthesizer so you can verify the notes before importing the .mid file into your preferred instrument plugin.",
  },
  {
    question: "Can I use the downloaded MIDI files for personal or commercial projects?",
    lead: "You can use the output only if you have rights to the original audio.",
    body: "Converting a copyrighted commercial song into MIDI does not grant you copyright to the underlying composition. Always make sure you own or have permission to use the source recording, as AI-transcribed output may not qualify for copyright everywhere.",
  },
  {
    question: "Do I need a DAW or account to play the converted MIDI file?",
    lead: "No, you can listen and inspect every note right on this page.",
    body: "After conversion finishes, the built-in MIDI Player and Piano Roll let you check pitch and rhythm immediately. Once you download the standard .mid file, you can also open it in GarageBand, FL Studio, Logic, Ableton, or piano learning apps.",
  },
  {
    question: "Can I paste a YouTube or Spotify link to convert it to MIDI?",
    lead: "No, MP3toMIDI.cc does not support downloading or ripping audio from YouTube, Spotify, or other streaming platforms.",
    body: "To respect music copyrights and platform rules, you must select a local MP3 or WAV file stored on your own device that you have legal permission to process.",
  },
];

export function FaqSection({
  items = HOME_FAQ_ITEMS,
  locale = "en",
}: {
  items?: FaqItem[];
  locale?: Locale;
}) {
  const isZh = locale === "zh";
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="faq-accordion overflow-hidden bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            {isZh ? "06 / 常见问题" : "06 / FAQ"}
          </span>
          <h2
            id="faq-heading"
            className="mb-4 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            {isZh ? "常见问题解答" : "Frequently Asked Questions"}
          </h2>
          <p className="text-base text-ink-secondary">
            {isZh
              ? "关于隐私安全、转换准确度、支持格式与版权使用的透明解答。"
              : "Straight answers about privacy, accuracy, supported audio formats, and copyright."}
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-8">
          {items.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="overflow-hidden rounded-[14px] border border-hairline bg-surface open:border-[#CFC8BC]"
            >
              <summary className="flex min-h-[56px] cursor-pointer items-center gap-3.5 px-5 py-4 font-display text-[1.05rem] font-semibold text-ink">
                {item.question}
              </summary>
              <p className="px-5 pb-5 pl-5 text-[0.95rem] text-ink-secondary sm:pl-[3.25rem]">
                <strong className="text-ink">{item.lead}</strong> {item.body}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
