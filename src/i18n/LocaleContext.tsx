"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  getLocaleFromPathname,
  LOCALE_META,
  type Locale,
} from "@/i18n/config";

export function useLocale(): Locale {
  const pathname = usePathname();
  return getLocaleFromPathname(pathname);
}

export function HtmlLangSync() {
  const locale = useLocale();

  useEffect(() => {
    const targetLang = LOCALE_META[locale].htmlLang;
    if (document.documentElement.lang !== targetLang) {
      document.documentElement.lang = targetLang;
    }
  }, [locale]);

  return null;
}
