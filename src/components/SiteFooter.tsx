import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer
      data-print-hide
      className="mt-24 border-t border-rule py-10 text-sm text-ink-3"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js and
          TypeScript
          {site.sourceRepo ? (
            <>
              {" — "}
              <a
                href={site.sourceRepo}
                className="link"
                target="_blank"
                rel="noreferrer noopener"
              >
                source
              </a>
            </>
          ) : null}
          .
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${site.email}`} className="link">
              Email
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              className="link"
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={site.github}
              className="link"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub
            </a>
          </li>
          <li>
            <a href={site.resumePath} className="link">
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
