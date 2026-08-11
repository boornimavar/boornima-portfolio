"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "Approach" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* A hairline appears under the header once the page moves, so the header
     reads as attached to the page at rest and as a layer over it when
     scrolling. Passive listener; the only work is a boolean comparison. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Escape closes the mobile menu and returns focus to the button that opened
     it, which is the part most disclosure menus forget. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      data-print-hide
      className={`sticky top-0 z-40 bg-paper/85 backdrop-blur-sm transition-shadow ${
        scrolled ? "border-b border-rule" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="display text-lg tracking-tight hover:text-accent"
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-ink-2 transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.resumePath}
            className="rounded-full border border-rule-strong px-4 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Résumé
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="sr-only">
            {open ? "Close menu" : "Open menu"}
          </span>
          {/* Two lines that become an X. Decorative, so hidden from the
              accessibility tree — the button's own label carries the meaning. */}
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-px w-5 bg-ink transition-transform duration-200 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-5 bg-ink transition-transform duration-200 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-rule bg-paper md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-2 sm:px-8">
            {links.map((l) => (
              <li key={l.href} className="border-b border-rule last:border-0">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-ink-2 hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-1">
              <a
                href={site.resumePath}
                onClick={() => setOpen(false)}
                className="inline-block rounded-full border border-rule-strong px-4 py-1.5 text-sm hover:border-accent hover:text-accent"
              >
                Résumé
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
