import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "联系我们与版权说明 — MP3toMIDI.cc",
  description:
    "联系 MP3toMIDI.cc 团队反馈 Bug、提出功能建议或处理版权与合规相关事宜。",
  alternates: getAlternates("zh", "/contact"),
};

export default function ZhContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[780px] space-y-6 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          联系与支持
        </span>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          联系我们与版权说明
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          如果你在使用过程中遇到浏览器兼容问题、功能建议、翻译勘误，或涉及版权与法律合规通知，欢迎直接通过电子邮件联系我们：
        </p>
        <div className="rounded-[14px] border border-hairline bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            官方联系与版权邮箱
          </p>
          <a
            href="mailto:support@mp3tomidi.cc"
            className="mt-2 inline-block font-display text-2xl font-bold text-accent-hover underline"
          >
            support@mp3tomidi.cc
          </a>
          <p className="mt-3 text-sm text-ink-secondary">
            说明：MP3toMIDI.cc 仅提供浏览器本地音频与 MIDI 处理工具，不托管、不存储、也不分发任何用户音频或第三方流媒体受版权保护的内容。
          </p>
        </div>
      </div>
    </section>
  );
}
