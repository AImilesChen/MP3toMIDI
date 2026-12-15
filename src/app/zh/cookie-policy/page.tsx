import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Cookie 政策 — MP3toMIDI.cc",
  description:
    "了解 MP3toMIDI.cc 如何使用本地偏好存储以及可选的匿名网站统计 Cookie。",
  alternates: getAlternates("zh", "/cookie-policy"),
};

export default function ZhCookiePolicyPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[780px] space-y-6 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          Cookie 说明
        </span>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Cookie 政策
        </h1>
        <div className="space-y-4 text-sm leading-relaxed text-ink-secondary">
          <h2 className="font-display text-lg font-bold text-ink">1. 必要存储</h2>
          <p>
            我们在浏览器 localStorage 中保存你的 Cookie 同意偏好，避免重复弹出提示条。我们的工具不需要登录，因此不使用账号会话 Cookie。
          </p>
          <h2 className="font-display text-lg font-bold text-ink">2. 可选统计 Cookie</h2>
          <p>
            仅当你点击“接受”时，网站才会启用 Google Analytics 4、Microsoft Clarity 与 Ahrefs Analytics 来了解工具页面性能与出错情况。你随时可以清除本站浏览器存储来重置选择。
          </p>
          <p>
            如有疑问请联系{" "}
            <a href="mailto:support@mp3tomidi.cc" className="text-accent-hover underline">
              support@mp3tomidi.cc
            </a>
            。
          </p>
        </div>
      </div>
    </section>
  );
}
