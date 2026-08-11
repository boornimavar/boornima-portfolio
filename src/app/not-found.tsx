import Link from "next/link";
import { projects } from "@/content/projects";
import { ArrowIcon } from "@/components/icons";

/* No `metadata` export here on purpose: Next's App Router does not apply
   metadata from not-found.tsx, so the root layout's title is what renders.
   Exporting one would look like it worked without doing anything. The response
   is still a real 404 status, which is what crawlers act on. */

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-4xl sm:text-5xl">
        That page does not exist.
      </h1>
      <p className="prose mt-4 text-ink-2">
        The link may be out of date. The case studies are all here:
      </p>
      <ul className="mt-8 flex flex-col gap-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}`}
              className="group inline-flex items-center gap-2 text-lg hover:text-accent"
            >
              {p.name}
              <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-88"
      >
        Back to the homepage
      </Link>
    </section>
  );
}
