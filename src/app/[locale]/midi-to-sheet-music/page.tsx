import type { Metadata } from "next";
import {
  buildLocalizedToolMetadata,
  getLocaleStaticParams,
  LocalizedToolView,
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
  return buildLocalizedToolMetadata(locale, "midi-to-sheet-music");
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LocalizedToolView rawLocale={locale} slug="midi-to-sheet-music" />;
}
