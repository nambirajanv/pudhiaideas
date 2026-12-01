import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ExperienceList } from "@/components/experience-list";
import { ContactCta } from "@/components/contact-cta";
import { profile, projects, skills, stats, lessons, community } from "@/lib/data";

export default function Home() {
  const [lead, em, tail] = profile.headline;

  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-16 sm:pt-32 sm:pb-24">
        <Container>
          <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-lg border border-border px-3 py-1.5 font-mono text-xs text-muted">
            <span className="pulse-dot relative size-2 rounded-full bg-emerald-500 text-emerald-500" />
            {profile.status}
          </p>
          <h1 className="animate-fade-up mt-8 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-6xl [animation-delay:60ms]">
            {lead} <span className="text-accent">{em}</span>
            {tail}
          </h1>
          <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-muted [animation-delay:140ms]">
            {profile.intro}
          </p>
          <p className="animate-fade-up mt-4 font-mono text-xs text-muted-2 [animation-delay:160ms]">
            {profile.origin}
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-4 [animation-delay:200ms]">
            <a
              href="#work"
              className="group btn btn-primary"
            >
              See selected work
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
            </a>
            <Link
              href="/about"
              className="btn btn-secondary"
            >
              About me
            </Link>
          </div>

          <dl className="animate-fade-up mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 sm:grid-cols-4 [animation-delay:280ms]">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-[-0.03em] tabular-nums sm:text-4xl">
                  {s.value}
                </dd>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em]">
                Case studies
              </h2>
            </div>
            <p className="max-w-sm text-muted">
              Automotive and e-commerce products used across Europe and Mexico.
              Each one starts with a problem, not a screen.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index === 2 ? 100 : 0}
                className={index === 0 ? "md:col-span-2" : undefined}
              >
                <ProjectCard project={project} index={index} featured={index === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Lessons */}
      <section className="border-t border-border bg-card py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What I&apos;ve learned</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-balance">
              Lessons from the projects that shaped how I design.
            </h2>
          </Reveal>
          <ol className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {lessons.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 80}>
                <span className="index-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 border-t border-border pt-4 text-lg font-medium">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-16 flex flex-wrap gap-2">
            {[...skills.focus, ...skills.tools].map((item) => (
              <span
                key={item}
                className="chip bg-background"
              >
                {item}
              </span>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Community */}
      <section className="border-t border-border py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-14">
          <Reveal className="overflow-hidden rounded-2xl border border-border">
            <Image
              src={community.image.src}
              alt={community.image.alt}
              width={community.image.width}
              height={community.image.height}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Community</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl text-balance">
              {community.title}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">{community.body}</p>
          </Reveal>
        </Container>
      </section>

      {/* Experience */}
      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <Reveal className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em]">Experience</h2>
            <Link href="/about" className="text-sm font-medium text-accent hover:underline">
              Full story →
            </Link>
          </Reveal>
          <ExperienceList />
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
