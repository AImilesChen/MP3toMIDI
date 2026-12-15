import type { Metadata } from "next";
import {
  buildLocalizedLegalMetadata,
  getLocaleStaticParams,
  LocalizedLegalView,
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
  return buildLocalizedLegalMetadata(locale, "privacy");
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LocalizedLegalView rawLocale={locale} slug="privacy" />;
}
