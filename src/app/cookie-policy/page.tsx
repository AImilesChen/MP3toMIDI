import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How MP3toMIDI.cc uses essential and analytics cookies (Google Analytics 4, Microsoft Clarity, and cookieless Ahrefs Web Analytics).",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <article className="mx-auto w-full max-w-[780px] px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="mb-3 font-display text-3xl font-bold text-ink sm:text-4xl">
        Cookie Policy
      </h1>
      <p className="mb-10 font-mono text-xs text-ink-muted">
        Last Updated: December 14, 2026
      </p>

      <div className="space-y-8 text-[0.96875rem] leading-relaxed text-ink-secondary">
        <p>
          This Cookie Policy explains how <strong className="text-ink">MP3toMIDI.cc</strong> uses cookies and similar browser storage technologies. Your audio files and generated MIDI files are processed 100% locally in your browser and are never stored in cookies or uploaded to our servers.
        </p>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">1. Essential Storage &amp; Security</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Cloudflare Security:</strong> Necessary technical cookies or edge checks used by Cloudflare to protect the site from DDoS attacks and abuse.
            </li>
            <li>
              <strong className="text-ink">Consent Preference (`mp3tomidi_analytics_consent`):</strong> Stored locally in your browser&apos;s `localStorage` to remember whether you accepted analytics cookies or chose &ldquo;Essential Only&rdquo;.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">2. Analytics Services We Use</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Google Analytics 4 (GA4):</strong> Uses analytics cookies (such as `_ga`) to measure page views, traffic sources, and anonymous tool events (e.g., conversion starts or MIDI downloads). Never receives your file names or audio contents.
            </li>
            <li>
              <strong className="text-ink">Microsoft Clarity:</strong> Uses cookies (`_clck`, `_clsk`) to generate aggregated heatmaps and interaction insights so we can spot UI bugs and mobile layout issues.
            </li>
            <li>
              <strong className="text-ink">Ahrefs Web Analytics:</strong> Lightweight, cookie-free web analytics used to measure aggregate traffic and SEO performance.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">3. Managing Your Cookie Preferences</h2>
          <p>
            You can choose &ldquo;Essential Only&rdquo; in our cookie banner to disable Google Analytics 4 and Microsoft Clarity, or clear cookies/site storage in your browser settings at any time. For more information on how we handle data, see our{" "}
            <Link href="/privacy" className="font-medium text-accent-hover underline">
              Privacy Policy
            </Link>{" "}
            or email{" "}
            <a href="mailto:support@mp3tomidi.cc" className="font-medium text-accent-hover underline">
              support@mp3tomidi.cc
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
