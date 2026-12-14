import Script from "next/script";

/**
 * Privacy-first analytics loader.
 * MVP defaults to cookie-free Cloudflare Web Analytics or Plausible.
 * Any unconfigured NEXT_PUBLIC_* ID is cleanly skipped.
 */
export function Analytics() {
  const cfBeaconToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausibleScriptUrl =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL ||
    "https://plausible.io/js/script.js";
  const ahrefsKey = process.env.NEXT_PUBLIC_AHREFS_ANALYTICS_ID;

  return (
    <>
      {cfBeaconToken ? (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
          strategy="afterInteractive"
        />
      ) : null}

      {plausibleDomain ? (
        <Script
          defer
          data-domain={plausibleDomain}
          src={plausibleScriptUrl}
          strategy="afterInteractive"
        />
      ) : null}

      {ahrefsKey ? (
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key={ahrefsKey}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}
