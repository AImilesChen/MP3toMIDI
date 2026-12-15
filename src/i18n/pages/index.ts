import type { NonDefaultLocale } from "@/i18n/config";
import type { LocalePagesDictionary } from "@/i18n/types";
import { ZH_PAGES } from "./zh";
import { FR_PAGES } from "./fr";
import { DE_PAGES } from "./de";
import { ES_PAGES } from "./es";
import { JA_PAGES } from "./ja";
import { KO_PAGES } from "./ko";
import { PT_PAGES } from "./pt";
import { RU_PAGES } from "./ru";
import { IT_PAGES } from "./it";
import { ID_PAGES } from "./id";
import { VI_PAGES } from "./vi";
import { TH_PAGES } from "./th";

const LOCALE_PAGES: Record<NonDefaultLocale, LocalePagesDictionary> = {
  zh: ZH_PAGES,
  fr: FR_PAGES,
  de: DE_PAGES,
  es: ES_PAGES,
  ja: JA_PAGES,
  ko: KO_PAGES,
  pt: PT_PAGES,
  ru: RU_PAGES,
  it: IT_PAGES,
  id: ID_PAGES,
  vi: VI_PAGES,
  th: TH_PAGES,
};

export function getLocalePages(locale: NonDefaultLocale): LocalePagesDictionary {
  return LOCALE_PAGES[locale];
}
