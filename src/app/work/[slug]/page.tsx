import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "@/content/projects";
import { site } from "@/content/site";
import { FlowDiagram } from "@/components/FlowDiagram";
import { ArrowLeftIcon, ExternalIcon } from "@/components/icons";

/* Three known slugs, generated at build time, so every case study is static HTML. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };

  return {
    title: `${project.name} case study`,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | ${site.name}`,
      description: project.tagline,
      url: `/work/${project.slug}`,
      images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${site.name}`,
      description: project.tagline,
      images: [project.image.src],
    },
  };
}

/** Shared heading treatment for the body sections of a case study. */
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="display mt-14 mb-4 text-2xl sm:text-[1.875rem]">
      {children}
    </h2>
  );
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-16">
      <Link
        href="/#work"
        className="mono inline-flex items-center gap-2 text-ink-3 hover:text-accent"
      >
        <ArrowLeftIcon />
        All work
      </Link>

      {/* ------------------------------------------------------------- Masthead */}
      <header className="mt-8 border-b border-rule pb-10">
        <p className="eyebrow">
          Case study · {project.year} · {project.stack.join(" / ")}
        </p>
        <h1 className="display mt-3 max-w-4xl text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
          {project.name}
        </h1>
        <p className="prose mt-5 text-lg text-ink-2">{project.tagline}</p>

        {/* Links sit above the fold. A recruiter who reads nothing else should
            still be one click from the running app and the source. */}
        <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-88"
            >
              Open the live app
              <ExternalIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              View the code
              <ExternalIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        {project.liveNote && (
          <p className="mono mt-3 text-ink-3">Note: {project.liveNote}</p>
        )}
      </header>

      <div className="grid gap-10 sm:grid-cols-12 sm:gap-12">
        {/* ----------------------------------------------------------- Sidebar */}
        <aside className="sm:col-span-4 sm:order-2">
          <dl className="flex flex-col gap-6 border-b border-rule pb-8 sm:sticky sm:top-24 sm:border-0 sm:pb-0">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd className="mt-1.5 text-sm text-ink-2">{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">Timeline</dt>
              <dd className="mt-1.5 text-sm text-ink-2">{project.timeline}</dd>
            </div>
            <div>
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-x-1.5 gap-y-1.5">
                  {project.fullStack.map((t) => (
                    <li
                      key={t}
                      className="mono rounded-full border border-rule px-2 py-0.5 text-ink-3"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>

        {/* -------------------------------------------------------------- Body */}
        <div className="sm:col-span-8 sm:order-1">
          {/* The skim layer. Three sentences that stand in for the whole page. */}
          <section className="mt-10 rounded-lg border border-rule bg-surface p-6">
            <h2 className="eyebrow">In short</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {project.tldr.map((t) => (
                <li key={t} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span className="text-[0.9375rem] text-ink-2">{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <figure className="mt-10">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 640px) 60vw, 100vw"
              className="h-auto w-full rounded-md border border-rule bg-surface"
              priority
            />
            <figcaption className="mono mt-3 text-ink-3">
              {project.name}, running.
            </figcaption>
          </figure>

          <div className="prose">
            <Heading>The problem</Heading>
            {project.problem.map((p) => (
              <p key={p} className="text-ink-2">
                {p}
              </p>
            ))}

            <Heading>What I built</Heading>
            {project.built.map((p) => (
              <p key={p} className="text-ink-2">
                {p}
              </p>
            ))}
          </div>

          <Heading>How it fits together</Heading>
          <FlowDiagram
            nodes={project.architecture.nodes}
            caption={project.architecture.caption}
          />

          <Heading>Decisions</Heading>
          <ol className="flex flex-col gap-8">
            {project.decisions.map((d, i) => (
              <li key={d.title} className="grid gap-1">
                <p className="mono text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-lg leading-snug font-medium">{d.title}</h3>
                <p className="prose mt-1 text-ink-2">{d.body}</p>
              </li>
            ))}
          </ol>

          <Heading>{project.challenge.title}</Heading>
          <div className="prose border-l-2 border-accent pl-5">
            {project.challenge.body.map((p) => (
              <p key={p} className="text-ink-2">
                {p}
              </p>
            ))}
          </div>

          <Heading>Trade-offs</Heading>
          <ul className="flex flex-col gap-7">
            {project.tradeoffs.map((t) => (
              <li key={t.title}>
                <h3 className="text-lg leading-snug font-medium">{t.title}</h3>
                <p className="prose mt-1.5 text-ink-2">{t.body}</p>
              </li>
            ))}
          </ul>

          <Heading>What I took from it</Heading>
          <p className="prose text-lg text-ink-2">{project.learned}</p>
        </div>
      </div>

      {/* ------------------------------------------------------------- Next up */}
      <nav
        aria-label="Next case study"
        className="mt-20 border-t border-rule pt-8"
      >
        <Link href={`/work/${next.slug}`} className="group block">
          <p className="eyebrow">Next case study</p>
          <p className="display mt-2 text-2xl group-hover:text-accent sm:text-3xl">
            {next.name}
          </p>
          <p className="mt-2 max-w-xl text-sm text-ink-2">{next.tagline}</p>
        </Link>
      </nav>

      <div className="mt-14 rounded-lg border border-rule bg-surface p-7">
        <p className="display text-2xl">
          Hiring a software engineer or full-stack developer?
        </p>
        <p className="mt-2 text-ink-2">
          I reply to everything, and I am happy to walk through this project.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-88"
          >
            {site.email}
          </a>
          <a
            href={site.resumePath}
            className="inline-flex items-center rounded-full border border-rule-strong px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Résumé (PDF)
          </a>
        </div>
      </div>
    </article>
  );
}
