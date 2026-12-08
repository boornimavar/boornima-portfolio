import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowIcon, ExternalIcon } from "@/components/icons";

/**
 * The whole card is clickable, but only the title is a real link. A stretched
 * pseudo-element covers the card. Repo and demo links sit above that overlay so
 * they stay independently clickable, and the keyboard order stays sane:
 * case study, then demo, then repo.
 */
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article
      data-reveal
      className="group relative grid gap-6 border-t border-rule pt-8 sm:grid-cols-12 sm:gap-8"
    >
      <div className="sm:col-span-5">
        {/* Not a link: the stretched overlay on the title below already covers
            the whole card, so wrapping the image in a second anchor would only
            add an unnamed link to the accessibility tree.

            The three apps have different natural proportions, so the cards crop
            to one shared ratio from the top, since the useful part of a screenshot
            is always the top of the page. */}
        <div className="aspect-16/10 overflow-hidden rounded-md border border-rule bg-surface">
          <Image
            src={project.image.src}
            alt=""
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 640px) 40vw, 100vw"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            priority={index === 0}
          />
        </div>
      </div>

      <div className="sm:col-span-7">
        {/* Stack lives in the chips below; repeating it here would be noise. */}
        <p className="eyebrow">
          {String(index + 1).padStart(2, "0")} · Case study · {project.year}
        </p>

        <h3 className="display mt-2 text-2xl sm:text-[1.75rem]">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors group-hover:text-accent"
          >
            {project.name}
            {/* Stretches the title's hit area over the whole card. */}
            <span className="absolute inset-0" />
          </Link>
        </h3>

        <p className="mt-3 max-w-prose text-ink-2">{project.tagline}</p>

        <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
          {project.stack.map((t) => (
            <li
              key={t}
              className="mono rounded-full border border-rule px-2.5 py-0.5 text-ink-3"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-accent"
          >
            Read the case study
            <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-ink-3 hover:text-accent"
            >
              Live demo <ExternalIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-ink-3 hover:text-accent"
            >
              Code <ExternalIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
