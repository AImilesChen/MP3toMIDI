"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_STORAGE_KEY } from "./Analytics";

export function CookieConsent() {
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
          Your audio always stays local in your browser. We use analytics cookies (Google Analytics 4 &amp; Microsoft Clarity) to improve tool reliability.{" "}
          <Link href="/cookie-policy" className="text-studio-text underline hover:text-accent">
            Cookie Policy
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => saveChoice("essential_only")}
            className="min-h-10 rounded-lg border border-[#3F3B36] px-3.5 text-xs font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320]"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className="min-h-10 rounded-lg bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
