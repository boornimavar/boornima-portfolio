import Link from "next/link";
import {
  site,
  quickFacts,
  principles,
  experience,
  education,
  skills,
  certifications,
} from "@/content/site";
import { projects, alsoBuilt } from "@/content/projects";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowIcon, ExternalIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero
          Everything a recruiter needs in the first screen: who, what kind of
          developer, the evidence, availability, and the two actions they might
          take. No typing animation — the headline is in the HTML, so it is
          there for search engines and on the first paint. */}
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-4 sm:px-8 sm:pt-24">
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
            />
            {site.availability}
          </span>
          <span aria-hidden="true" className="text-rule-strong">
            /
          </span>
          <span>{site.location}</span>
        </p>

        {/* Broken on the sentence boundary rather than left to wrap, so the
            second sentence starts a line instead of orphaning its last word.
            Derived from the single headline string, so there is nothing to keep
            in sync — a one-sentence headline simply renders as one line. */}
        <h1 className="display mt-5 text-[2.5rem] leading-[1.03] sm:text-6xl lg:text-[4.25rem]">
          {site.headline.split(/(?<=\.)\s+/).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-5 max-w-3xl text-lg text-ink-2 sm:text-xl">
          {site.subhead}
        </p>

        <div className="mt-8 grid gap-10 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-7">
            <p className="text-ink-2">{site.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-88"
              >
                See three case studies
                <ArrowIcon />
              </Link>
              <a
                href={site.resumePath}
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                Résumé (PDF)
              </a>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-ink-3 underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {site.email}
              </a>
            </div>
          </div>

          {/* The scannable summary. Deliberately dull: labels and values, the
              facts a recruiter is checking for in the first few seconds. */}
          <dl className="sm:col-span-4 sm:col-start-9">
            {quickFacts.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-3 gap-3 border-t border-rule py-2.5 last:border-b"
              >
                <dt className="eyebrow pt-1">{f.label}</dt>
                <dd className="col-span-2 text-sm text-ink-2">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Work
          Placed immediately after the hero because it is the strongest
          evidence. Nothing separates the pitch from the proof. */}
      <Section
        id="work"
        eyebrow="Selected work"
        title="Three projects, in detail"
        intro="Each one is a case study rather than a screenshot: the problem it solves, the decisions I made, what I traded away, and where it would stop working. All three are deployed, and all the code is public."
      >
        <div className="flex flex-col gap-14">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-16 border-t border-rule pt-8" data-reveal>
          <h3 className="eyebrow">Also built</h3>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2">
            {alsoBuilt.map((item) => (
              <li key={item.name}>
                <a
                  href={item.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1.5 font-medium hover:text-accent"
                >
                  {item.name}
                  <ExternalIcon className="text-ink-3 group-hover:text-accent" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mono mt-1 text-ink-3">{item.stack}</p>
                <p className="mt-2 text-sm text-ink-2">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ------------------------------------------------------------- How I work
          Three principles, each with the project that proves it. This is the
          part that shows judgment rather than a list of technologies. */}
      <Section
        id="about"
        eyebrow="How I work"
        title="What I do differently now"
        intro="Not a philosophy — each of these came from getting something wrong first, and each links to the project where you can check it."
        className="border-t border-rule"
      >
        <ol className="grid gap-10 sm:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} data-reveal>
              <p className="mono text-accent">0{i + 1}</p>
              <h3 className="mt-3 text-lg leading-snug font-medium">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-ink-2">{p.body}</p>
              <Link
                href={`/work/${p.proof.slug}`}
                className="mono mt-4 inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                {p.proof.label}
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------------------------------------------------------- Experience
          An editorial two-column CV: dates on the left, substance on the right.
          Collapses to a single column on mobile. */}
      <Section
        id="experience"
        eyebrow="Experience"
        title="Internships"
        intro="Three internships across the stack — a Rails codebase, Python automation, and front-end work from Figma handoffs. I have not held a full-time role yet; this is what I did in the ones I have had."
        className="border-t border-rule"
      >
        <div className="flex flex-col gap-12">
          {experience.map((role) => (
            <article
              key={role.company}
              data-reveal
              className="grid gap-4 border-t border-rule pt-7 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-4">
                <p className="mono text-ink-3">
                  {role.start} — {role.end}
                </p>
                <h3 className="mt-2 text-lg font-medium">{role.company}</h3>
                <p className="text-sm text-ink-2">{role.title}</p>
                <p className="mt-1 text-sm text-ink-3">{role.location}</p>
              </div>
              <div className="sm:col-span-8">
                <ul className="flex flex-col gap-2.5">
                  {role.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-ink-2">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-3 shrink-0 bg-rule-strong"
                      />
                      <span className="text-[0.9375rem]">{b}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
                  {role.stack.map((t) => (
                    <li
                      key={t}
                      className="mono rounded-full border border-rule px-2.5 py-0.5 text-ink-3"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------------- Skills */}
      <Section
        eyebrow="Toolkit"
        title="What I know, honestly graded"
        intro="Grouped by how well I actually know each one, because a flat list of thirty logos tells you nothing about which I could use unaided tomorrow."
        className="border-t border-rule"
      >
        <dl className="grid gap-10 sm:grid-cols-3">
          {skills.map((group) => (
            <div key={group.label} data-reveal>
              <dt>
                <span className="text-base font-medium">{group.label}</span>
                <span className="mono mt-1 block text-ink-3">{group.note}</span>
              </dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-x-2 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-rule bg-surface px-3 py-1 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ----------------------------------------------------------- Education
          Absent from the previous version of this site, which for an
          entry-level candidate is the single most common screening filter. */}
      <Section
        eyebrow="Education & certifications"
        title="Background"
        className="border-t border-rule"
      >
        <div className="grid gap-12 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <ul className="flex flex-col gap-8">
              {education.map((e) => (
                <li
                  key={e.institution}
                  data-reveal
                  className="grid gap-2 border-t border-rule pt-6 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="mono text-ink-3 sm:col-span-4">
                    {e.start} — {e.end}
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="font-medium">{e.credential}</h3>
                    <p className="text-sm text-ink-2">{e.institution}</p>
                    <p className="mono mt-1 text-ink-3">
                      {e.detail} · {e.location}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-5" data-reveal>
            <h3 className="eyebrow border-t border-rule pt-6">
              Courses completed
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              {certifications.map((c) => (
                <li key={c.name}>
                  <p className="text-sm leading-snug">{c.name}</p>
                  <p className="mono mt-0.5 text-ink-3">{c.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------------- Contact */}
      <Section
        id="contact"
        eyebrow="Contact"
        title="Hiring for a junior front-end or full-stack role?"
        intro="I am looking for my first full-time position and I reply to everything. The fastest way to reach me is email — or take the résumé and the code with you."
        className="border-t border-rule"
      >
        <div className="grid gap-10 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <CopyEmail email={site.email} />
            <p className="mt-4 text-sm text-ink-3">
              Happy to walk through any of the three case studies, or the code
              behind them, in a call.
            </p>
          </div>
          <ul className="flex flex-col gap-3 sm:col-span-5">
            {[
              { href: site.linkedin, label: "LinkedIn", sub: site.linkedinHandle, ext: true },
              { href: site.github, label: "GitHub", sub: site.githubHandle, ext: true },
              { href: site.resumePath, label: "Résumé", sub: "PDF, one page", ext: false },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.ext
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="group flex items-center justify-between gap-4 border-b border-rule py-3 hover:border-accent"
                >
                  <span>
                    <span className="font-medium group-hover:text-accent">
                      {l.label}
                    </span>
                    <span className="mono mt-0.5 block text-ink-3">
                      {l.sub}
                    </span>
                  </span>
                  <ArrowIcon className="shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                  {l.ext && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
