import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ProjectCover } from "@/components/project-cover";
import { ReadingProgress } from "@/components/reading-progress";
import { Reveal } from "@/components/reveal";
import { Figure } from "@/components/figure";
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
    openGraph: { images: [project.cover.src] },
  };
}

const Arrow = ({ back = false, className = "size-4" }: { back?: boolean; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className={className}
    aria-hidden
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d={back ? "M19 12H5M11 18l-6-6 6-6" : "M5 12h14M13 6l6 6-6 6"}
    />
  </svg>
);

function SideLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="hidden sm:block">
      <p className="sticky top-24 text-sm font-medium uppercase tracking-wide text-muted-2">
        {children}
      </p>
    </div>
  );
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
            <Arrow back />
            All work
          </Link>

          <p className="animate-fade-up mt-8 text-sm font-medium tracking-wide text-accent">
            {project.company}
          </p>
          <h1 className="animate-fade-up mt-3 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl [animation-delay:60ms]">
            {project.title}
          </h1>
          <p className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:100ms]">
            {project.tagline}
          </p>

          <dl className="animate-fade-up mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 text-sm sm:grid-cols-4 [animation-delay:160ms]">
            {project.meta.map((m) => (
              <div key={m.label}>
                <dt className="text-muted-2">{m.label}</dt>
                <dd className="mt-1 font-medium leading-snug">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="animate-fade-up overflow-hidden rounded-2xl border border-border [animation-delay:220ms]">
            <ProjectCover
              project={project}
              className="aspect-[16/10] sm:aspect-[2/1]"
              sizes="(min-width: 1024px) 1024px, 100vw"
              preload
            />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-8 sm:grid-cols-[200px_1fr] sm:gap-16">
          <SideLabel>Overview</SideLabel>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {project.overview.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-14">
        <Container>
          <p className="text-sm font-medium uppercase tracking-wide text-muted-2">Impact</p>
          <dl className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {project.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 80}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-5xl font-medium tracking-tight text-accent tabular-nums">
                  {m.value}
                </dd>
                <dd className="mt-2 max-w-[16rem] text-sm text-muted">{m.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {project.sections.map((section) => (
        <section key={section.heading} className="border-t border-border py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-[200px_1fr] sm:gap-16">
              <SideLabel>{section.heading}</SideLabel>
              <Reveal className="max-w-2xl space-y-4">
                <h2 className="font-display text-2xl font-medium tracking-tight sm:hidden">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-[17px] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ol className="space-y-3 pt-2">
                    {section.list.map((item, i) => (
                      <li key={item} className="flex gap-4 text-[17px] leading-relaxed">
                        <span className="font-display italic text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-muted">{item}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </Reveal>
            </div>
            {section.images && (
              <div className="mt-12 space-y-12">
                {section.images.map((image) => (
                  <Figure key={image.src} image={image} />
                ))}
              </div>
            )}
          </Container>
        </section>
      ))}

      <section className="border-t border-border bg-card py-16 sm:py-20">
        <Container
          className={`grid grid-cols-1 gap-12 ${project.nextSteps ? "md:grid-cols-2" : ""}`}
        >
          <Reveal>
            <h2 className="font-display text-2xl font-medium tracking-tight">Learnings</h2>
            <ol className="mt-6 space-y-4">
              {project.learnings.map((item, i) => (
                <li key={item} className="flex gap-4 text-[16px] leading-relaxed">
                  <span className="font-display italic text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          {project.nextSteps && (
            <Reveal delay={100}>
              <h2 className="font-display text-2xl font-medium tracking-tight">Next steps</h2>
              <ol className="mt-6 space-y-4">
                {project.nextSteps.map((item, i) => (
                  <li key={item} className="flex gap-4 text-[16px] leading-relaxed">
                    <span className="font-display italic text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-muted">{item}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          )}
        </Container>
      </section>

      {nextProject && (
        <section className="border-t border-border py-16 sm:py-24">
          <Container>
            <p className="text-sm font-medium uppercase tracking-wide text-muted-2">
              Next case study
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group mt-4 inline-flex items-baseline gap-3 font-display text-3xl font-medium tracking-tight text-balance transition-colors hover:text-accent sm:text-4xl"
            >
              {nextProject.title}
              <Arrow className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Container>
        </section>
      )}
    </>
  );
}
