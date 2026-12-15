import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";

export function FinalCtaSection({
  targetHref = "#workbench",
  locale = "en",
}: {
  targetHref?: string;
  locale?: Locale;
}) {
  const ui = getUiCopy(locale).finalCta;
  const resolvedHref = targetHref.startsWith("#")
    ? targetHref
    : localePath(locale, targetHref);

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="overflow-hidden bg-paper pb-16 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[20px] border border-studio-border bg-studio p-8 text-studio-text sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="final-cta-heading"
              className="mb-3 font-display text-3xl font-bold sm:text-4xl"
            >
              {ui.heading}
            </h2>
            <p className="max-w-[52ch] text-base text-studio-muted">{ui.body}</p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5">
            <Link
              href={resolvedHref}
              className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
            >
              {ui.button}
            </Link>
            <span className="font-mono text-xs text-studio-muted">{ui.footnote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
