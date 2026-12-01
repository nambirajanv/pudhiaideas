import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { ExperienceList } from "@/components/experience-list";
import { ContactCta } from "@/components/contact-cta";
import { Figure } from "@/components/figure";
import { Reveal } from "@/components/reveal";
import { profile, skills, education, beyondWork } from "@/lib/data";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description: profile.aboutHeadline,
};

export default function AboutPage() {
  const { portrait } = profile;

  return (
    <>
      <section className="pt-20 pb-14 sm:pt-28">
        <Container>
          <p className="animate-fade-up text-sm font-medium tracking-wide text-accent">About me</p>
          <h1 className="animate-fade-up mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-6xl [animation-delay:60ms]">
            {profile.aboutHeadline}
          </h1>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_300px] md:gap-16">
          <div className="animate-fade-up space-y-5 text-[17px] leading-relaxed text-muted [animation-delay:120ms]">
            {profile.longBio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <aside className="animate-fade-up space-y-8 [animation-delay:180ms]">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-border">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  sizes="300px"
                  preload
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-2">{portrait.caption}</figcaption>
            </figure>

            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-2">Based in</h3>
              <p className="mt-2 font-medium">{profile.location}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-2">Focus areas</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[...skills.focus, ...skills.tools].map((item) => (
                  <li key={item} className="rounded-full border border-border px-3 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <Reveal>
            <h2 className="font-display text-4xl font-medium tracking-tight">Experience</h2>
          </Reveal>
          <ExperienceList />

          <Reveal className="mt-20">
            <h2 className="font-display text-4xl font-medium tracking-tight">Education</h2>
          </Reveal>
          <ol className="mt-10 border-t border-border">
            {education.map((e, i) => (
              <Reveal
                as="li"
                key={e.title}
                delay={i * 60}
                className="grid grid-cols-1 gap-2 border-b border-border py-6 sm:grid-cols-[1fr_1.3fr_2fr] sm:items-baseline sm:gap-6"
              >
                <span className="text-sm tabular-nums text-muted-2">{e.period}</span>
                <p className="font-medium">{e.title}</p>
                <p className="text-[15px] text-muted">{e.place}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border bg-card py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-accent">{beyondWork.title}</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
              Videos, blog posts, and a very persistent owl.
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">{beyondWork.body}</p>
          </Reveal>
          <Figure image={beyondWork.image} className="mt-12" />
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
