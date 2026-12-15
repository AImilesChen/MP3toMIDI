import type { NonDefaultLocale } from "@/i18n/config";
import type { LocalePagesDictionary } from "@/i18n/types";
import { ZH_PAGES } from "./zh";
import { FR_PAGES } from "./fr";
import { DE_PAGES } from "./de";

const LOCALE_PAGES: Record<NonDefaultLocale, LocalePagesDictionary> = {
  zh: ZH_PAGES,
  fr: FR_PAGES,
  de: DE_PAGES,
};

export function getLocalePages(locale: NonDefaultLocale): LocalePagesDictionary {
  return LOCALE_PAGES[locale];
}
