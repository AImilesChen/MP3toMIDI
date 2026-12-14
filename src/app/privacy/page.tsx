import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MP3toMIDI.cc handles your privacy: audio files are processed 100% locally in your browser with zero server uploads.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-[780px] px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="mb-3 font-display text-3xl font-bold text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mb-10 font-mono text-xs text-ink-muted">
        Last Updated: December 14, 2026
      </p>

      <div className="space-y-8 text-[0.96875rem] leading-relaxed text-ink-secondary">
        <p>
          Welcome to <strong className="text-ink">MP3toMIDI.cc</strong> (&ldquo;mp3tomidi.cc&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We are committed to protecting your privacy and being transparent about how our website works.
        </p>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">1. What We Collect</h2>
          <p>
            Our core audio-to-MIDI conversion tools run <strong className="text-ink">locally inside your web browser</strong>. We do <strong className="text-ink">not</strong> upload, transmit, or store your audio files or generated MIDI files on our servers.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Standard Server &amp; Security Logs:</strong> When you load our web pages or model files, our infrastructure provider (Cloudflare) automatically processes technical request data, including your IP address, browser type (User-Agent), requested URL, and timestamp.
            </li>
            <li>
              <strong className="text-ink">Website Analytics:</strong> We use Google Analytics 4 (GA4), Microsoft Clarity, and cookieless Ahrefs Web Analytics to measure page views, browser performance, interaction heatmaps, and anonymous tool usage counts (such as conversion success or MIDI download counts). We do not record your file names, audio contents, or personal identifiers in analytics events.
            </li>
            <li>
              <strong className="text-ink">Communications You Send Us:</strong> If you contact us via email, we collect your email address, name (if provided), and the contents of your message.
            </li>
          </ul>
          <p>
            We do not require user registration, and we do not collect payment information during the current free version of the service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">2. Why We Collect It</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong className="text-ink">Service Delivery &amp; Security:</strong> To deliver web pages and open-source recognition models to your browser, prevent abuse/DDoS attacks, and troubleshoot technical errors.</li>
            <li><strong className="text-ink">Product Improvement:</strong> To understand aggregate conversion success rates, browser compatibility, and page performance.</li>
            <li><strong className="text-ink">User Support &amp; Legal Compliance:</strong> To respond to your inquiries, bug reports, or copyright/legal notices.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">3. Third-Party Services</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Cloudflare, Inc.:</strong> Web hosting, CDN, and security/DDoS protection.
            </li>
            <li>
              <strong className="text-ink">Google Analytics 4 (Google LLC):</strong> Traffic attribution and anonymous tool usage analytics.
            </li>
            <li>
              <strong className="text-ink">Microsoft Clarity (Microsoft Corporation):</strong> Aggregated UI heatmaps and interaction diagnostics to fix usability bugs.
            </li>
            <li>
              <strong className="text-ink">Ahrefs Web Analytics (Ahrefs Pte. Ltd.):</strong> Cookieless aggregate traffic and SEO performance analytics.
            </li>
            <li>
              <strong className="text-ink">Email Routing Provider:</strong> Used solely to receive and reply to messages you send to our support email address.
            </li>
          </ul>
          <p>
            You can opt out of Google Analytics 4 and Microsoft Clarity at any time by choosing &ldquo;Essential Only&rdquo; in our cookie banner. We do not use third-party cloud AI APIs to process your audio files.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">4. Data Storage &amp; Retention</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong className="text-ink">Audio Files &amp; Generated MIDI:</strong> Stored for <strong className="text-ink">0 seconds</strong> on our servers (never uploaded). Data exists only in your browser&apos;s temporary memory (RAM) and is cleared when you refresh or close the browser tab.</li>
            <li><strong className="text-ink">Server &amp; Security Logs:</strong> Retained by Cloudflare for up to <strong className="text-ink">30 days</strong> for security and operational diagnostics, then automatically purged.</li>
            <li><strong className="text-ink">Analytics Data:</strong> Retained in anonymized/aggregated form per provider settings (up to <strong className="text-ink">14 months</strong> in GA4 and <strong className="text-ink">30 days</strong> for Clarity session diagnostics).</li>
            <li><strong className="text-ink">Support &amp; Inquiry Emails:</strong> Retained for <strong className="text-ink">90 days</strong> after your inquiry is resolved, or up to <strong className="text-ink">2 years</strong> if required to document a legal or copyright dispute.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">5. Your Privacy Rights (GDPR &amp; CCPA)</h2>
          <p>
            Depending on your location (including the EEA, the UK, and California, USA), you may have the right to access, correct, delete, or restrict processing of your personal data. <strong className="text-ink">We do not sell or share your personal information for cross-context behavioral advertising.</strong>
          </p>
          <p>
            To exercise any of these rights, email us at{" "}
            <a href="mailto:support@mp3tomidi.cc" className="font-medium text-accent-hover underline">
              support@mp3tomidi.cc
            </a>
            . We will respond within 30 days.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">6. Children&apos;s Privacy</h2>
          <p>
            This website is intended for a general audience and is not directed to children under the age of 13 (or under 16 in certain EEA jurisdictions). We do not knowingly collect personal information from children.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-ink">7. Contact Us</h2>
          <p>
            For questions about this Privacy Policy, please contact{" "}
            <a href="mailto:support@mp3tomidi.cc" className="font-medium text-accent-hover underline">
              support@mp3tomidi.cc
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
