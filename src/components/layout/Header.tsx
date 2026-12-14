"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavTool {
  href: string;
  label: string;
  desc: string;
}

// Shown ONLY inside the Converters dropdown (zero duplication with top bar)
const CONVERTER_TOOLS: NavTool[] = [
  { href: "/", label: "MP3 to MIDI", desc: "Convert MP3 to .mid locally" },
  { href: "/wav-to-midi", label: "WAV to MIDI", desc: "Uncompressed WAV to .mid" },
  { href: "/audio-to-midi", label: "Audio to MIDI", desc: "Transcribe supported audio" },
  { href: "/midi-to-mp3", label: "MIDI to MP3", desc: "Synthesize .mid to MP3/WAV" },
];

// Shown directly on the top navigation bar (zero duplication with dropdown)
const DIRECT_NAV_TOOLS: NavTool[] = [
  { href: "/bpm-finder", label: "BPM Finder", desc: "Estimate song tempo" },
  { href: "/key-finder", label: "Key Finder", desc: "Estimate musical key & scale" },
  { href: "/chord-detector", label: "Chord Detector", desc: "Detect chord timeline" },
  { href: "/midi-player", label: "MIDI Player", desc: "Play .mid + Piano Roll" },
  { href: "/midi-to-sheet-music", label: "Sheet Music", desc: "Grand staff & MusicXML" },
  { href: "/mp3-tag-editor", label: "Tag Editor", desc: "Edit MP3 ID3v2 & cover art" },
];

const ALL_NAV_TOOLS = [...CONVERTER_TOOLS, ...DIRECT_NAV_TOOLS];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [convertersOpen, setConvertersOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const isConverterActive = CONVERTER_TOOLS.some((t) => t.href === pathname);

  useEffect(() => {
    setConvertersOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!convertersOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setConvertersOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConvertersOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [convertersOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 font-display text-xl font-bold tracking-tight text-ink"
          aria-label="MP3toMIDI.cc Home"
        >
          <svg
            width="34"
            height="34"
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

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink lg:hidden"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Desktop Navigation: Converters Dropdown + Direct Tool Links (Zero Duplication) */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setConvertersOpen((prev) => !prev)}
              aria-expanded={convertersOpen}
              aria-haspopup="true"
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[0.92rem] font-medium transition-colors ${
                convertersOpen || isConverterActive
                  ? "bg-accent-tint text-accent-hover"
                  : "text-ink-secondary hover:bg-subtle hover:text-ink"
              }`}
            >
              <span>Converters</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  convertersOpen ? "rotate-180" : ""
                }`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {convertersOpen ? (
              <div
                role="menu"
                aria-label="Audio & MIDI Converters"
                className="absolute left-0 top-[calc(100%+8px)] z-50 w-[290px] rounded-[14px] border border-hairline bg-surface p-2.5 shadow-[0_20px_48px_-16px_rgba(20,19,18,0.22)]"
              >
                <ul className="space-y-1">
                  {CONVERTER_TOOLS.map((tool) => {
                    const active = pathname === tool.href;
                    return (
                      <li key={tool.href}>
                        <Link
                          href={tool.href}
                          role="menuitem"
                          onClick={() => setConvertersOpen(false)}
                          className={`block rounded-lg px-3 py-2 transition-colors ${
                            active
                              ? "bg-accent-tint text-accent-hover"
                              : "text-ink hover:bg-subtle"
                          }`}
                        >
                          <span className="block font-display text-sm font-semibold">
                            {tool.label}
                          </span>
                          <span className="block text-xs text-ink-muted">
                            {tool.desc}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>

          {DIRECT_NAV_TOOLS.map((tool) => {
            const active = pathname === tool.href;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 text-[0.9rem] font-medium transition-colors ${
                  active
                    ? "bg-accent-tint text-accent-hover"
                    : "text-ink-secondary hover:bg-subtle hover:text-ink"
                }`}
              >
                {tool.label}
              </Link>
            );
          })}

          <Link
            href="/about"
            className={`inline-flex min-h-11 items-center rounded-lg px-3 text-[0.92rem] font-medium transition-colors ${
              pathname === "/about"
                ? "bg-accent-tint text-accent-hover"
                : "text-ink-secondary hover:bg-subtle hover:text-ink"
            }`}
          >
            About
          </Link>
        </nav>
      </div>

      {/* Mobile / Tablet Drawer */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-hairline bg-paper px-4 py-4 lg:hidden"
        >
          <span className="mb-2 block px-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            All Free Tools
          </span>
          <div className="mb-4 grid grid-cols-2 gap-1.5">
            {ALL_NAV_TOOLS.map((tool) => {
              const active = pathname === tool.href;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-medium ${
                    active
                      ? "border-accent-border bg-accent-tint text-accent-hover"
                      : "border-hairline bg-surface text-ink hover:bg-subtle"
                  }`}
                >
                  {tool.label}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-1 border-t border-hairline pt-3">
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
            >
              Contact
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
