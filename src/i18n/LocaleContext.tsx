"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  getLocaleFromPathname,
  LOCALE_META,
  type Locale,
} from "@/i18n/config";
import type { UiCopy } from "@/i18n/ui";

const UiCopyContext = createContext<UiCopy | null>(null);

export function UiCopyProvider({
  ui,
  children,
}: {
  ui: UiCopy;
  children: ReactNode;
}) {
  return <UiCopyContext.Provider value={ui}>{children}</UiCopyContext.Provider>;
}

export function useUiCopy(): UiCopy {
  const ctx = useContext(UiCopyContext);
  if (!ctx) {
    throw new Error("useUiCopy must be used inside UiCopyProvider");
  }
  return ctx;
}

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
