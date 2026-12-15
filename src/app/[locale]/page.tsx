import type { Metadata } from "next";
import {
  buildLocalizedHomeMetadata,
  getLocaleStaticParams,
  LocalizedHomeView,
} from "@/components/i18n/LocalizedPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLocaleStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedHomeMetadata(locale);
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LocalizedHomeView rawLocale={locale} />;
}
