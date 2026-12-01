import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ProjectCover } from "@/components/project-cover";
import { ReadingProgress } from "@/components/reading-progress";
import { Reveal } from "@/components/reveal";
import { getProjectBySlug, projects, profile } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${profile.name}`,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = project.nextSlug
    ? getProjectBySlug(project.nextSlug)
    : projects.find((p) => p.slug !== project.slug);

  return (
    <>
      <ReadingProgress />
      <section className="pt-16 pb-10 sm:pt-24">
        <Container>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 12H5M11 18l-6-6 6-6"
              />
            </svg>
            All work
          </Link>

          <h1 className="animate-fade-up mt-8 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl">
            {project.title}
          </h1>
          <p className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:100ms]">
            {project.tagline}
          </p>

          <dl className="animate-fade-up mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 text-sm sm:grid-cols-4 [animation-delay:160ms]">
            <div>
              <dt className="text-muted-2">Role</dt>
              <dd className="mt-1 font-medium">{project.role}</dd>
            </div>
            <div>
              <dt className="text-muted-2">Company</dt>
              <dd className="mt-1 font-medium">{project.company}</dd>
            </div>
            <div>
              <dt className="text-muted-2">Timeline</dt>
              <dd className="mt-1 font-medium">{project.year}</dd>
            </div>
            <div>
              <dt className="text-muted-2">Focus</dt>
              <dd className="mt-1 font-medium">{project.tags[0]}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="animate-fade-up overflow-hidden rounded-2xl border border-border [animation-delay:220ms]">
            <ProjectCover project={project} className="aspect-[16/9] sm:aspect-[16/8]" />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-16 sm:grid-cols-[220px_1fr]">
          <div className="hidden sm:block">
            <p className="sticky top-24 text-sm font-medium uppercase tracking-wide text-muted-2">
              Overview
            </p>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {project.overview}
          </p>
        </Container>
      </section>

      <section className="border-t border-border py-14">
        <Container>
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {project.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 80}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-5xl font-medium tracking-tight text-accent tabular-nums">
                  {m.value}
                </dd>
                <dd className="mt-2 text-sm text-muted">{m.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {project.sections.map((section) => (
        <section key={section.heading} className="border-t border-border py-16">
          <Container className="grid grid-cols-1 gap-8 sm:grid-cols-[220px_1fr] sm:gap-16">
            <div className="hidden sm:block">
              <h2 className="sticky top-24 text-sm font-medium uppercase tracking-wide text-muted-2">
                {section.heading}
              </h2>
            </div>
            <Reveal className="max-w-2xl space-y-4">
              <h2 className="font-display text-2xl font-medium tracking-tight sm:hidden">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-[17px] leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </Container>
        </section>
      ))}

      <section className="border-t border-border py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-medium tracking-tight">
            Outcomes
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {project.outcomes.map((outcome, i) => (
              <Reveal
                as="li"
                key={outcome}
                delay={i * 80}
                className="rounded-2xl border border-border bg-card p-6 text-[15px] leading-relaxed"
              >
                <span className="mb-3 block font-display text-sm italic text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {outcome}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {nextProject && (
        <section className="border-t border-border py-16 sm:py-24">
          <Container>
            <p className="text-sm font-medium uppercase tracking-wide text-muted-2">
              Next project
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group mt-4 inline-flex items-baseline gap-3 font-display text-3xl font-medium tracking-tight text-balance transition-colors hover:text-accent sm:text-4xl"
            >
              {nextProject.title}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M13 6l6 6-6 6"
                />
              </svg>
            </Link>
          </Container>
        </section>
      )}
    </>
  );
}
