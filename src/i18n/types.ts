import type { FaqItem } from "@/components/sections/FaqSection";

export interface LocalizedStepItem {
  title: string;
  desc: string;
}

export interface LocalizedTableSpec {
  kicker: string;
  heading: string;
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
}

export interface LocalizedToolPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  ctaLabel?: string;
  stepsKicker: string;
  stepsHeading: string;
  steps: [LocalizedStepItem, LocalizedStepItem, LocalizedStepItem];
  table: LocalizedTableSpec;
  faqs: FaqItem[];
}

export interface LocalizedHomeCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  howKicker: string;
  howHeading: string;
  steps: [LocalizedStepItem, LocalizedStepItem, LocalizedStepItem];
  casesKicker: string;
  casesHeading: string;
  bestTitle: string;
  bestPoints: string[];
  limitsTitle: string;
  limitsPoints: string[];
  faqs: FaqItem[];
}

export interface LocalizedLegalSection {
  heading: string;
  body: string;
}

export interface LocalizedLegalCopy {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  intro?: string;
  updatedLabel?: string;
  sections: LocalizedLegalSection[];
  contactPrompt?: string;
}

export type ToolSlug =
  | "wav-to-midi"
  | "m4a-to-midi"
  | "audio-to-midi"
  | "midi-player"
  | "bpm-finder"
  | "key-finder"
  | "chord-detector"
  | "midi-to-mp3"
  | "midi-to-sheet-music"
  | "mp3-to-sheet-music"
  | "piano-to-midi"
  | "vocal-to-midi"
  | "mp3-tag-editor";

export type LegalSlug =
  | "about"
  | "privacy"
  | "cookie-policy"
  | "terms"
  | "contact";

export interface LocalePagesDictionary {
  stepBadgePrefix: string;
  home: LocalizedHomeCopy;
  tools: Record<ToolSlug, LocalizedToolPageCopy>;
  legal: Record<LegalSlug, LocalizedLegalCopy>;
}
