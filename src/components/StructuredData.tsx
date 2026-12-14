import { HOME_FAQ_ITEMS } from "@/components/sections/FaqSection";

const STRUCTURED_DATA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://mp3tomidi.cc/#organization",
      name: "MP3toMIDI.cc",
      url: "https://mp3tomidi.cc/",
      logo: {
        "@type": "ImageObject",
        url: "https://mp3tomidi.cc/icon.png",
        width: 192,
        height: 192,
      },
      email: "support@mp3tomidi.cc",
      sameAs: ["https://github.com/AImilesChen/MP3toMIDI"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@mp3tomidi.cc",
        url: "https://mp3tomidi.cc/contact",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://mp3tomidi.cc/#website",
      name: "MP3toMIDI.cc",
      url: "https://mp3tomidi.cc/",
      publisher: { "@id": "https://mp3tomidi.cc/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "WebApplication",
      "@id": "https://mp3tomidi.cc/#webapp",
      name: "MP3toMIDI.cc",
      alternateName: "Free MP3 to MIDI Converter",
      url: "https://mp3tomidi.cc/",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any (Web Browser)",
      browserRequirements: "Requires Web Audio API and JavaScript",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: { "@id": "https://mp3tomidi.cc/#organization" },
      description:
        "Free, privacy-first browser-based MP3 to MIDI converter with Audio Trimmer, Piano Roll preview, MIDI Player, BPM Finder, Key Finder, Chord Detector, MIDI to MP3, and MIDI to Sheet Music.",
      featureList: [
        "Local browser-based MP3 and WAV to MIDI transcription with zero server uploads",
        "Built-in Audio Trimmer with waveform preview",
        "Interactive Piano Roll visualizer and browser MIDI synthesizer",
        "Local BPM Finder, Key Finder (with Camelot wheel), and Chord Detector",
        "MIDI to MP3/WAV synthesis and Grand Staff Sheet Music / MusicXML export",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://mp3tomidi.cc/#faq",
      mainEntity: HOME_FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${item.lead} ${item.body}`,
        },
      })),
    },
  ],
};

export function StructuredData() {
  return (
    <script type="application/ld+json">
      {JSON.stringify(STRUCTURED_DATA_GRAPH)}
    </script>
  );
}
