import type { ReactNode } from "react";

/**
 * Every section on the site shares one header treatment: a mono eyebrow, a
 * serif title, and a hairline rule. Consistency here is what makes the page
 * scannable — a recruiter learns the pattern once and can then skip through it.
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 ${className}`}
    >
      <header className="mb-10 border-b border-rule pb-5 sm:mb-14">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-2 text-3xl sm:text-[2.6rem]">{title}</h2>
        {intro && (
          <p className="prose mt-4 text-ink-2 text-[1.0625rem]">{intro}</p>
        )}
      </header>
      {children}
    </section>
  );
}
