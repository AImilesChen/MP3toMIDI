import type { ReactNode } from "react";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export interface ZhStepItem {
  title: string;
  desc: string;
}

export interface ZhTableSpec {
  kicker: string;
  heading: string;
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
}

interface ZhToolPageTemplateProps {
  slug: string;
  h1: string;
  subtitle: string;
  workbench: ReactNode;
  stepsKicker: string;
  stepsHeading: string;
  steps: [ZhStepItem, ZhStepItem, ZhStepItem];
  table: ZhTableSpec;
  faqs: FaqItem[];
}

export function ZhToolPageTemplate({
  slug,
  h1,
  subtitle,
  workbench,
  stepsKicker,
  stepsHeading,
  steps,
  table,
  faqs,
}: ZhToolPageTemplateProps) {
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
              {h1}
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              {subtitle}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 100% 免费
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 不限次数
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 无需注册
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 浏览器本地处理
              </span>
            </div>
          </div>

          {workbench}
        </div>
      </section>

      <section
        aria-labelledby={`${slug}-steps`}
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            {stepsKicker}
          </span>
          <h2
            id={`${slug}-steps`}
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            {stepsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((step, idx) => (
              <article
                key={step.title}
                className="rounded-[14px] border border-hairline bg-surface p-6"
              >
                <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  步骤 0{idx + 1}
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
            {table.kicker}
          </span>
          <h2
            id={`${slug}-table`}
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            {table.heading}
          </h2>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">{table.columns[0]}</th>
                  <th className="px-5 py-3.5">{table.columns[1]}</th>
                  <th className="px-5 py-3.5">{table.columns[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {table.rows.map((row) => (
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

      <RelatedToolsSection excludeSlug={slug} locale="zh" />
      <FaqSection items={faqs} locale="zh" />
      <FinalCtaSection targetHref="/" locale="zh" />
    </>
  );
}
