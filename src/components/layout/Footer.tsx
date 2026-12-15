"use client";

import Link from "next/link";
import { localePath } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleContext";

export function Footer() {
  const locale = useLocale();
  const isZh = locale === "zh";

  const toolLinks = [
    { href: "/", en: "MP3 to MIDI", zh: "MP3 转 MIDI" },
    { href: "/wav-to-midi", en: "WAV to MIDI", zh: "WAV 转 MIDI" },
    { href: "/audio-to-midi", en: "Audio to MIDI", zh: "音频转 MIDI" },
    { href: "/midi-player", en: "Online MIDI Player", zh: "在线 MIDI 播放器" },
    { href: "/bpm-finder", en: "BPM Finder", zh: "BPM 测速工具" },
    { href: "/key-finder", en: "Key Finder", zh: "调性检测工具" },
    { href: "/chord-detector", en: "Chord Detector", zh: "和弦检测工具" },
    { href: "/midi-to-mp3", en: "MIDI to MP3", zh: "MIDI 转 MP3" },
    { href: "/midi-to-sheet-music", en: "MIDI to Sheet Music", zh: "MIDI 转五线谱" },
    { href: "/mp3-tag-editor", en: "MP3 Tag Editor", zh: "MP3 标签编辑器" },
  ];

  const legalLinks = [
    { href: "/about", en: "About", zh: "关于我们" },
    { href: "/privacy", en: "Privacy Policy", zh: "隐私政策" },
    { href: "/cookie-policy", en: "Cookie Policy", zh: "Cookie 政策" },
    { href: "/terms", en: "Terms of Service", zh: "服务条款" },
    { href: "/contact", en: "Contact & Copyright", zh: "联系与版权说明" },
  ];

  return (
    <footer className="border-t border-hairline bg-subtle py-12 text-sm text-ink-secondary">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={localePath(locale, "/")}
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="64" height="64" rx="14" fill="#141312" />
                <rect x="12" y="25" width="4" height="14" rx="2" fill="#FBF9F5" opacity="0.55" />
                <rect x="19" y="17" width="4" height="30" rx="2" fill="#FBF9F5" opacity="0.85" />
                <rect x="26" y="22" width="4" height="20" rx="2" fill="#FBF9F5" />
                <rect x="36" y="17" width="16" height="6" rx="3" fill="#D94E1F" />
                <rect x="40" y="29" width="12" height="6" rx="3" fill="#FBF9F5" />
                <rect x="36" y="41" width="16" height="6" rx="3" fill="#D94E1F" />
              </svg>
              <span>
                MP3toMIDI<span className="text-accent">.cc</span>
              </span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-ink-secondary">
              {isZh
                ? "MP3toMIDI.cc — 免费、隐私优先的浏览器本地 MP3 转 MIDI 与音频分析工具箱。无需注册、零文件上传。"
                : "MP3toMIDI.cc — Free, browser-based MP3 to MIDI converter. Local processing, no signup."}
            </p>
            <div className="mt-4 flex items-center gap-3 font-mono text-xs">
              <Link
                href="/"
                className={!isZh ? "font-semibold text-accent-hover underline" : "hover:text-ink"}
              >
                English
              </Link>
              <span className="text-ink-muted">·</span>
              <Link
                href="/zh"
                className={isZh ? "font-semibold text-accent-hover underline" : "hover:text-ink"}
              >
                简体中文
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              {isZh ? "免费工具" : "Tools"}
            </h4>
            <ul className="space-y-1">
              {toolLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline"
                  >
                    {isZh ? item.zh : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              {isZh ? "法律与支持" : "Legal & Support"}
            </h4>
            <ul className="space-y-1">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline"
                  >
                    {isZh ? item.zh : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-1.5 border-t border-hairline pt-6 text-xs text-ink-muted">
          <p>
            © 2026 MP3toMIDI.cc. {isZh ? "保留所有权利。联系邮箱：" : "All rights reserved. Contact:"}{" "}
            <a href="mailto:support@mp3tomidi.cc" className="underline hover:text-ink">
              support@mp3tomidi.cc
            </a>
          </p>
          <p>
            {isZh
              ? "文中提及的所有产品名称与商标（包括 Spotify、GarageBand、FL Studio、Logic、Ableton 等）均归各自所有者所有，提及不代表任何从属或背书关系。"
              : "All product names and trademarks (including Spotify, GarageBand, FL Studio, Logic, and Ableton) are the property of their respective owners. Use does not imply affiliation or endorsement."}
          </p>
        </div>
      </div>
    </footer>
  );
}
