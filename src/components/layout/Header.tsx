"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navHref = (hash: string) => (isHome ? hash : `/${hash}`);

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
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink md:hidden"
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

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          <Link
            href={navHref("#tools")}
            className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-[0.95rem] font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            Tools
          </Link>
          <Link
            href={navHref("#how-it-works")}
            className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-[0.95rem] font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            How It Works
          </Link>
          <Link
            href={navHref("#faq")}
            className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-[0.95rem] font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            FAQ
          </Link>
          <Link
            href={navHref("#workbench")}
            className="inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-[0.95rem] font-semibold text-paper transition-colors hover:bg-accent hover:text-white"
          >
            Convert Free
          </Link>
        </nav>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-hairline bg-paper px-4 py-3 md:hidden"
        >
          <Link
            href={navHref("#tools")}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
          >
            Tools
          </Link>
          <Link
            href={navHref("#how-it-works")}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
          >
            How It Works
          </Link>
          <Link
            href={navHref("#faq")}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
          >
            FAQ
          </Link>
          <Link
            href={navHref("#workbench")}
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 font-semibold text-white"
          >
            Convert Free
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
