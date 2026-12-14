import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Copyright",
  description:
    "Contact MP3toMIDI.cc for technical support, bug reports, privacy requests, or copyright notices.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="mx-auto w-full max-w-[780px] px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="mb-3 font-display text-3xl font-bold text-ink sm:text-4xl">
        Contact &amp; Copyright
      </h1>
      <p className="mb-8 text-base text-ink-secondary">
        Need help with browser conversion, want to report a bug, or have a privacy/copyright inquiry? Reach out directly by email.
      </p>

      <div className="space-y-6 rounded-[14px] border border-hairline bg-surface p-7">
        <div>
          <h2 className="mb-1 font-display text-lg font-bold text-ink">
            General Support &amp; Privacy Requests
          </h2>
          <p className="mb-2 text-sm text-ink-secondary">
            Include your browser name and device type if you are reporting an audio decoding or conversion issue.
          </p>
          <a
            href="mailto:privacy@mp3tomidi.cc"
            className="inline-flex min-h-11 items-center font-mono text-sm font-semibold text-accent-hover underline"
          >
            privacy@mp3tomidi.cc
          </a>
        </div>

        <div className="border-t border-hairline pt-6">
          <h2 className="mb-1 font-display text-lg font-bold text-ink">
            Copyright / DMCA Inquiries
          </h2>
          <p className="text-sm text-ink-secondary">
            MP3toMIDI.cc processes user-selected audio strictly inside the user&apos;s own browser and does not host or distribute audio files. If you believe any static content on this website infringes your copyright, email{" "}
            <a href="mailto:privacy@mp3tomidi.cc" className="font-medium text-accent-hover underline">
              privacy@mp3tomidi.cc
            </a>{" "}
            with the exact URL and details of the work, and we will review and respond promptly.
          </p>
        </div>
      </div>
    </article>
  );
}
