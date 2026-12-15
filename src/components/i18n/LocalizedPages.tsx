import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAlternates,
  isNonDefaultLocale,
  NON_DEFAULT_LOCALES,
  type NonDefaultLocale,
} from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";
import { getLocalePages } from "@/i18n/pages";
import type { LegalSlug, ToolSlug } from "@/i18n/types";
import { Workbench } from "@/components/tool/Workbench";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { MidiPlayerWorkbench } from "@/components/tool/MidiPlayerWorkbench";
import { MidiToMp3Workbench } from "@/components/tool/MidiToMp3Workbench";
import { MidiToSheetWorkbench } from "@/components/tool/MidiToSheetWorkbench";
import { Mp3ToSheetWorkbench } from "@/components/tool/Mp3ToSheetWorkbench";
import { PianoToMidiWorkbench } from "@/components/tool/PianoToMidiWorkbench";
import { VocalToMidiWorkbench } from "@/components/tool/VocalToMidiWorkbench";
import { Mp3TagEditorWorkbench } from "@/components/tool/Mp3TagEditorWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export function getLocaleStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export function resolveNonDefaultLocale(raw: string): NonDefaultLocale {
  if (!isNonDefaultLocale(raw)) {
    notFound();
  }
  return raw;
}

export function buildLocalizedHomeMetadata(rawLocale: string): Metadata {
  const locale = resolveNonDefaultLocale(rawLocale);
  const copy = getLocalePages(locale).home;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: getAlternates(locale, "/"),
  };
}

export function buildLocalizedToolMetadata(
  rawLocale: string,
  slug: ToolSlug
): Metadata {
  const locale = resolveNonDefaultLocale(rawLocale);
  const copy = getLocalePages(locale).tools[slug];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: getAlternates(locale, `/${slug}`),
  };
}

export function buildLocalizedLegalMetadata(
  rawLocale: string,
  slug: LegalSlug
): Metadata {
  const locale = resolveNonDefaultLocale(rawLocale);
  const copy = getLocalePages(locale).legal[slug];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: getAlternates(locale, `/${slug}`),
  };
}

function TrustStrip({ locale }: { locale: NonDefaultLocale }) {
  const items = getUiCopy(locale).trustStrip;
  return (
    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-ink-muted">
      {items.map((label) => (
        <span key={label} className="inline-flex items-center gap-1">
          <span className="text-emerald-600">✓</span> {label}
        </span>
      ))}
    </div>
  );
}

export function LocalizedHomeView({ rawLocale }: { rawLocale: string }) {
  const locale = resolveNonDefaultLocale(rawLocale);
  const dict = getLocalePages(locale);
  const copy = dict.home;

  return (
    <>
      <section
        aria-labelledby="localized-hero-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-14 sm:pt-8"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="localized-hero-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {copy.h1}
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              {copy.subtitle}
            </p>
            <TrustStrip locale={locale} />
          </div>

          <Workbench pageId="home" />
        </div>
      </section>

      <section
        aria-labelledby="localized-how-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            {copy.howKicker}
          </span>
          <h2
            id="localized-how-heading"
            className="mb-10 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            {copy.howHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {copy.steps.map((step, idx) => (
              <article
                key={step.title}
                className="rounded-[14px] border border-hairline bg-surface p-6"
              >
                <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  {dict.stepBadgePrefix} 0{idx + 1}
                </span>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-secondary">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="localized-cases-heading"
        className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            {copy.casesKicker}
          </span>
          <h2
            id="localized-cases-heading"
            className="mb-10 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            {copy.casesHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">
                {copy.bestTitle}
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                {copy.bestPoints.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">
                {copy.limitsTitle}
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                {copy.limitsPoints.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="mp3-to-midi" locale={locale} />
      <FaqSection items={copy.faqs} locale={locale} />
      <FinalCtaSection targetHref="#workbench" locale={locale} />
    </>
  );
}

function renderWorkbenchForSlug(slug: ToolSlug, ctaLabel?: string) {
  switch (slug) {
    case "wav-to-midi":
      return <Workbench pageId="wav-to-midi" ctaLabel={ctaLabel} />;
    case "m4a-to-midi":
      return (
        <Workbench
          pageId="m4a-to-midi"
          acceptAttr=".m4a,.aac,.mp4,.mp3,.wav,audio/*"
          ctaLabel={ctaLabel}
        />
      );
    case "audio-to-midi":
      return <Workbench pageId="audio-to-midi" ctaLabel={ctaLabel} />;
    case "midi-player":
      return <MidiPlayerWorkbench />;
    case "bpm-finder":
      return <AudioAnalysisWorkbench mode="bpm" />;
    case "key-finder":
      return <AudioAnalysisWorkbench mode="key" />;
    case "chord-detector":
      return <AudioAnalysisWorkbench mode="chord" />;
    case "midi-to-mp3":
      return <MidiToMp3Workbench />;
    case "midi-to-sheet-music":
      return <MidiToSheetWorkbench />;
    case "mp3-to-sheet-music":
      return <Mp3ToSheetWorkbench />;
    case "piano-to-midi":
      return <PianoToMidiWorkbench />;
    case "vocal-to-midi":
      return <VocalToMidiWorkbench />;
    case "mp3-tag-editor":
      return <Mp3TagEditorWorkbench />;
  }
}

export function LocalizedToolView({
  rawLocale,
  slug,
}: {
  rawLocale: string;
  slug: ToolSlug;
}) {
  const locale = resolveNonDefaultLocale(rawLocale);
  const dict = getLocalePages(locale);
  const copy = dict.tools[slug];

  return (
    <>
      <section
        aria-labelledby={`${slug}-heading`}
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-14 sm:pt-8"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id={`${slug}-heading`}
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {copy.h1}
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              {copy.subtitle}
            </p>
            <TrustStrip locale={locale} />
          </div>

          {renderWorkbenchForSlug(slug, copy.ctaLabel)}
        </div>
      </section>

      <section
        aria-labelledby={`${slug}-steps`}
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            {copy.stepsKicker}
          </span>
          <h2
            id={`${slug}-steps`}
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            {copy.stepsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {copy.steps.map((step, idx) => (
              <article
                key={step.title}
                className="rounded-[14px] border border-hairline bg-surface p-6"
              >
                <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  {dict.stepBadgePrefix} 0{idx + 1}
                </span>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-secondary">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby={`${slug}-table`}
        className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            {copy.table.kicker}
          </span>
          <h2
            id={`${slug}-table`}
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            {copy.table.heading}
          </h2>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">{copy.table.columns[0]}</th>
                  <th className="px-5 py-3.5">{copy.table.columns[1]}</th>
                  <th className="px-5 py-3.5">{copy.table.columns[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {copy.table.rows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-5 py-3.5 font-display font-semibold text-ink">
                      {row[0]}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-accent-hover">
                      {row[1]}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug={slug} locale={locale} />
      <FaqSection items={copy.faqs} locale={locale} />
      <FinalCtaSection targetHref="/" locale={locale} />
    </>
  );
}

export function LocalizedLegalView({
  rawLocale,
  slug,
}: {
  rawLocale: string;
  slug: LegalSlug;
}) {
  const locale = resolveNonDefaultLocale(rawLocale);
  const copy = getLocalePages(locale).legal[slug];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[780px] space-y-6 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          {copy.kicker}
        </span>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          {copy.h1}
        </h1>
        {copy.updatedLabel ? (
          <p className="font-mono text-xs text-ink-muted">{copy.updatedLabel}</p>
        ) : null}
        {copy.intro ? (
          <p className="text-base leading-relaxed text-ink-secondary">{copy.intro}</p>
        ) : null}

        <div className="space-y-5 text-sm leading-relaxed text-ink-secondary">
          {copy.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-display text-lg font-bold text-ink">
                {sec.heading}
              </h2>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>

        {copy.contactPrompt ? (
          <div className="rounded-[14px] border border-hairline bg-surface p-5 text-sm text-ink-secondary">
            <span>{copy.contactPrompt} </span>
            <a
              href="mailto:support@mp3tomidi.cc"
              className="font-semibold text-accent-hover underline"
            >
              support@mp3tomidi.cc
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
