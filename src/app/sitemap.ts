import type { MetadataRoute } from "next";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALES,
  localePath,
  SITE_URL,
} from "@/i18n/config";

const ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/mp3-to-sheet-music", changeFrequency: "weekly", priority: 0.95 },
  { path: "/piano-to-midi", changeFrequency: "weekly", priority: 0.9 },
  { path: "/vocal-to-midi", changeFrequency: "weekly", priority: 0.9 },
  { path: "/m4a-to-midi", changeFrequency: "weekly", priority: 0.9 },
  { path: "/wav-to-midi", changeFrequency: "weekly", priority: 0.9 },
  { path: "/audio-to-midi", changeFrequency: "weekly", priority: 0.9 },
  { path: "/midi-player", changeFrequency: "weekly", priority: 0.85 },
  { path: "/bpm-finder", changeFrequency: "weekly", priority: 0.85 },
  { path: "/key-finder", changeFrequency: "weekly", priority: 0.85 },
  { path: "/chord-detector", changeFrequency: "weekly", priority: 0.85 },
  { path: "/midi-to-mp3", changeFrequency: "weekly", priority: 0.85 },
  { path: "/midi-to-sheet-music", changeFrequency: "weekly", priority: 0.85 },
  { path: "/mp3-tag-editor", changeFrequency: "weekly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.3 },
  { path: "/cookie-policy", changeFrequency: "monthly", priority: 0.3 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.3 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    const languages: Record<string, string> = {};
    for (const loc of LOCALES) {
      languages[LOCALE_META[loc].hreflang] = `${SITE_URL}${localePath(loc, route.path)}`;
    }
    languages["x-default"] = `${SITE_URL}${localePath(DEFAULT_LOCALE, route.path)}`;

    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}${localePath(locale, route.path)}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority:
          locale === DEFAULT_LOCALE
            ? route.priority
            : Number((route.priority * 0.95).toFixed(2)),
        alternates: { languages },
      });
    }
  }

  return entries;
}
