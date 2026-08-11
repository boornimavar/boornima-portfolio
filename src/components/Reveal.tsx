"use client";

import { useEffect } from "react";

/**
 * Adds `is-visible` to every [data-reveal] element as it enters the viewport,
 * once, then stops observing it. All of the actual styling lives in
 * globals.css, scoped to `.js` so the no-JavaScript case renders visible.
 */
export function Reveal() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (nodes.length === 0) return;

    /* No observer at all for reduced-motion or old browsers — the CSS already
       handles reduced-motion, and this avoids leaving content hidden if
       IntersectionObserver is missing. */
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return null;
}
