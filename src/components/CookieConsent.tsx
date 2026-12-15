"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_STORAGE_KEY } from "./Analytics";
import { localePath } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleContext";

export function CookieConsent() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const saveChoice = (value: "accepted" | "essential_only") => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    window.dispatchEvent(new Event("mp3tomidi-consent-change"));
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-[680px] rounded-[14px] border border-studio-border bg-studio p-4 text-sm text-studio-text shadow-2xl sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-studio-muted sm:text-[0.8125rem]">
          {isZh
            ? "你的音频始终保留在本地浏览器中，不会上传到服务器。我们使用统计 Cookie（Google Analytics 4 与 Microsoft Clarity）来改进工具稳定性。"
            : "Your audio always stays local in your browser. We use analytics cookies (Google Analytics 4 & Microsoft Clarity) to improve tool reliability."}{" "}
          <Link
            href={localePath(locale, "/cookie-policy")}
            className="text-studio-text underline hover:text-accent"
          >
            {isZh ? "Cookie 政策" : "Cookie Policy"}
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => saveChoice("essential_only")}
            className="min-h-10 rounded-lg border border-[#3F3B36] px-3.5 text-xs font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320]"
          >
            {isZh ? "仅必要" : "Essential Only"}
          </button>
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className="min-h-10 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            {isZh ? "接受" : "Accept"}
          </button>
        </div>
      </div>
    </aside>
  );
}
