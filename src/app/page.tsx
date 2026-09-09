import Link from "next/link";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { profile, projects, experience, skills } from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
        >
          <div className="h-72 w-[36rem] rounded-full bg-accent/20" />
        </div>
        <Container>
          <p className="animate-fade-up text-sm font-medium tracking-wide text-accent">
            {profile.role} · {profile.location}
          </p>
          <h1 className="animate-fade-up mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-6xl">
            {profile.tagline}
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted [animation-delay:120ms]">
            {profile.shortBio}
          </p>
          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-4 [animation-delay:200ms]">
            <a
              href="#work"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              View selected work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>
        </Container>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-medium tracking-tight">
                Selected work
              </h2>
              <p className="mt-2 max-w-md text-muted">
                A few projects I&apos;m proud of — spanning fintech,
                healthtech, and the design systems that hold products
                together.
              </p>
            </div>
            <Link
              href="/about"
              className="text-sm font-medium text-accent hover:underline"
            >
              More about my process →
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                size={index === 0 ? "large" : "default"}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* About + skills snippet */}
      <section className="border-t border-border py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight">
              A little about how I work
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
              {profile.longBio.slice(0, 2).map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              Read my full story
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
                  d="M5 12h14M13 6l6 6-6 6"
                />
              </svg>
            </Link>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-2">
                Focus areas
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-1.5 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-2">
                Tools
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.tools.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-1.5 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Experience */}
      <section className="border-t border-border py-16 sm:py-24">
        <Container>
          <h2 className="font-display text-3xl font-medium tracking-tight">
            Experience
          </h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {experience.map((job) => (
              <div
                key={job.company}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[1fr_1.3fr_2fr] sm:items-baseline sm:gap-6"
              >
                <span className="text-sm text-muted">{job.period}</span>
                <div>
                  <p className="font-medium">{job.role}</p>
                  <p className="text-sm text-muted">{job.company}</p>
                </div>
                <p className="text-[15px] leading-relaxed text-muted">
                  {job.summary}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
        <Container>
          <div className="rounded-3xl border border-border bg-card px-8 py-16 text-center sm:px-16">
            <h2 className="font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
              Working on something that needs a design partner?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted">
              I&apos;m always up for a conversation about product, craft, or
              the occasional spreadsheet turned into something people love
              using.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                {profile.email}
              </a>
              <a
                href={profile.resumeUrl}
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Download résumé
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
