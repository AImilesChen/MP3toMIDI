import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isNonDefaultLocale } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";
import { UiCopyProvider } from "@/i18n/LocaleContext";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    notFound();
  }
  return <UiCopyProvider ui={getUiCopy(locale)}>{children}</UiCopyProvider>;
}
