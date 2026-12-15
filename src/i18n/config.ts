import type { Metadata } from "next";

export const LOCALES = ["en", "zh", "zh-TW", "fr", "de", "es", "ja", "ko", "pt", "ru", "it", "id", "vi", "th", "tr"] as const;
export const NON_DEFAULT_LOCALES = ["zh", "zh-TW", "fr", "de", "es", "ja", "ko", "pt", "ru", "it", "id", "vi", "th", "tr"] as const;

export type Locale = (typeof LOCALES)[number];
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const SITE_URL = "https://mp3tomidi.cc";

export const LOCALE_META: Record<
  Locale,
  { label: string; shortLabel: string; htmlLang: string; hreflang: string }
> = {
  en: {
    label: "English",
    shortLabel: "EN",
    htmlLang: "en",
    hreflang: "en",
  },
  zh: {
    label: "简体中文",
    shortLabel: "简中",
    htmlLang: "zh-CN",
    hreflang: "zh-Hans",
  },
  "zh-TW": {
    label: "繁體中文",
    shortLabel: "繁體",
    htmlLang: "zh-TW",
    hreflang: "zh-Hant",
  },
  fr: {
    label: "Français",
    shortLabel: "FR",
    htmlLang: "fr",
    hreflang: "fr",
  },
  de: {
    label: "Deutsch",
    shortLabel: "DE",
    htmlLang: "de",
    hreflang: "de",
  },
  es: {
    label: "Español",
    shortLabel: "ES",
    htmlLang: "es",
    hreflang: "es",
  },
  ja: {
    label: "日本語",
    shortLabel: "日本語",
    htmlLang: "ja",
    hreflang: "ja",
  },
  ko: {
    label: "한국어",
    shortLabel: "한국어",
    htmlLang: "ko",
    hreflang: "ko",
  },
  pt: {
    label: "Português",
    shortLabel: "PT",
    htmlLang: "pt",
    hreflang: "pt",
  },
  ru: {
    label: "Русский",
    shortLabel: "RU",
    htmlLang: "ru",
    hreflang: "ru",
  },
  it: {
    label: "Italiano",
    shortLabel: "IT",
    htmlLang: "it",
    hreflang: "it",
  },
  id: {
    label: "Bahasa Indonesia",
    shortLabel: "ID",
    htmlLang: "id",
    hreflang: "id",
  },
  vi: {
    label: "Tiếng Việt",
    shortLabel: "VI",
    htmlLang: "vi",
    hreflang: "vi",
  },
  th: {
    label: "ไทย",
    shortLabel: "ไทย",
    htmlLang: "th",
    hreflang: "th",
  },
  tr: {
    label: "Türkçe",
    shortLabel: "TR",
    htmlLang: "tr",
    hreflang: "tr",
  },
};

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value);
}

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return DEFAULT_LOCALE;
  for (const loc of NON_DEFAULT_LOCALES) {
    if (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)) {
      return loc;
    }
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  for (const loc of NON_DEFAULT_LOCALES) {
    if (pathname === `/${loc}`) return "/";
    if (pathname.startsWith(`/${loc}/`)) {
      return pathname.slice(loc.length + 1) || "/";
    }
  }
  return pathname || "/";
}

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function getAlternates(
  locale: Locale,
  basePath: string
): NonNullable<Metadata["alternates"]> {
  const normalized = basePath.startsWith("/") ? basePath : `/${basePath}`;
  const canonical = localePath(locale, normalized);
  const languages: Record<string, string> = {};

  for (const loc of LOCALES) {
    languages[LOCALE_META[loc].hreflang] = `${SITE_URL}${localePath(loc, normalized)}`;
  }
  languages["x-default"] = `${SITE_URL}${localePath(DEFAULT_LOCALE, normalized)}`;

  return {
    canonical,
    languages,
  };
}
