"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-QFQVGFPN5R";
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zsyez5l035";
const AHREFS_KEY =
  process.env.NEXT_PUBLIC_AHREFS_ANALYTICS_ID || "48VC9andcASlrA+YGjc4GQ";
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const PLAUSIBLE_SCRIPT_URL =
  process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL ||
  "https://plausible.io/js/script.js";
const CF_BEACON_TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

export const CONSENT_STORAGE_KEY = "mp3tomidi_analytics_consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
    [key: string]: unknown;
  }
}

export function Analytics() {
  const [optedOut, setOptedOut] = useState(false);

  useEffect(() => {
    const readPreference = () => {
      try {
        const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
        const isDeclined = saved === "essential_only";
        setOptedOut(isDeclined);
        if (GA_ID) {
          window[`ga-disable-${GA_ID}`] = isDeclined;
        }
        if (isDeclined && typeof window.clarity === "function") {
          window.clarity("consent", false);
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    };

    readPreference();
    window.addEventListener("mp3tomidi-consent-change", readPreference);
    return () => {
      window.removeEventListener("mp3tomidi-consent-change", readPreference);
    };
  }, []);

  return (
    <>
      {/* Cookieless / lightweight analytics */}
      {AHREFS_KEY ? (
        <Script
          id="ahrefs-analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key={AHREFS_KEY}
          strategy="afterInteractive"
        />
      ) : null}

      {CF_BEACON_TOKEN ? (
        <Script
          id="cf-web-analytics"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
          strategy="afterInteractive"
        />
      ) : null}

      {PLAUSIBLE_DOMAIN ? (
        <Script
          id="plausible-analytics"
          defer
          data-domain={PLAUSIBLE_DOMAIN}
          src={PLAUSIBLE_SCRIPT_URL}
          strategy="afterInteractive"
        />
      ) : null}

      {/* GA4 & Microsoft Clarity (respects user opt-out choice) */}
      {!optedOut && GA_ID ? (
        <>
          <Script
            id="ga4-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      ) : null}

      {!optedOut && CLARITY_ID ? (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      ) : null}
    </>
  );
}
