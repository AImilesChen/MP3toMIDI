import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/Analytics";
import { CookieConsent } from "@/components/CookieConsent";
import { StructuredData } from "@/components/StructuredData";
import { HtmlLangSync, UiCopyProvider } from "@/i18n/LocaleContext";
import { getAlternates } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mp3tomidi.cc"),
  title: {
    default: "Free MP3 to MIDI Converter — Unlimited, Private & No Signup | MP3toMIDI.cc",
    template: "%s | MP3toMIDI.cc",
  },
  description:
    "Convert MP3 and WAV audio to MIDI right in your browser. Trim clips, preview notes on a Piano Roll, listen before downloading—free with no signup.",
  alternates: getAlternates("en", "/"),
  openGraph: {
    type: "website",
    siteName: "MP3toMIDI.cc",
    url: "https://mp3tomidi.cc",
    title: "Free MP3 to MIDI Converter — Unlimited, Private & No Signup | MP3toMIDI.cc",
    description:
      "Convert MP3 and WAV audio to MIDI right in your browser. Trim clips, preview notes on a Piano Roll, listen before downloading—free with no signup.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MP3toMIDI.cc — Free Browser-Based MP3 to MIDI Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free MP3 to MIDI Converter — Unlimited, Private & No Signup | MP3toMIDI.cc",
    description:
      "Upload MP3 or WAV, trim your clip, preview notes on a Piano Roll, and download a standard .mid file locally.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <HtmlLangSync />
        <StructuredData />
        <Header />
        <UiCopyProvider ui={getUiCopy("en")}>
          <main className="flex-1">{children}</main>
        </UiCopyProvider>
        <Footer />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
