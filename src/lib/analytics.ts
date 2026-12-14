export type AnalyticsEventName =
  | "cta_click"
  | "hero_cta_click"
  | "faq_open"
  | "example_click"
  | "upload_started"
  | "upload_success"
  | "trim_used"
  | "conversion_started"
  | "conversion_success"
  | "conversion_failed"
  | "midi_preview_play"
  | "piano_roll_view"
  | "midi_download"
  | "bpm_analysis"
  | "key_analysis"
  | "chord_analysis"
  | "outbound_click";

export interface AnalyticsProps {
  location?: string;
  destination?: string;
  page?: string;
  format?: string;
  keyword?: string;
}

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string> }
    ) => void;
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

/**
 * Privacy-first event tracking: never records filenames, audio contents, or PII.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  props: AnalyticsProps = {}
): void {
  if (typeof window === "undefined") return;

  const cleanProps: Record<string, string> = {};
  for (const [k, v] of Object.entries(props)) {
    if (typeof v === "string" && v.length > 0) {
      cleanProps[k] = v;
    }
  }

  try {
    if (typeof window.plausible === "function") {
      window.plausible(eventName, { props: cleanProps });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, cleanProps);
    }
  } catch {
    // Analytics must never interrupt user tool actions.
  }
}
