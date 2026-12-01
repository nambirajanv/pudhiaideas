import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ExperienceList } from "@/components/experience-list";
import { ContactCta } from "@/components/contact-cta";
import { profile, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description: profile.shortBio,
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-20 pb-14 sm:pt-28">
        <Container>
          <p className="text-sm font-medium tracking-wide text-accent">
            About
          </p>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl">
            Design is how I make sense of complicated things.
          </h1>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="grid grid-cols-1 gap-12 sm:grid-cols-[1fr_320px]">
          <div className="space-y-5 text-[17px] leading-relaxed text-muted">
            {profile.longBio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-medium uppercase tracking-wide text-muted-2">
                Based in
              </p>
              <p className="mt-2 font-medium">{profile.location}</p>
              <p className="mt-6 text-sm font-medium uppercase tracking-wide text-muted-2">
                Reach me at
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block font-medium text-accent hover:underline"
              >
                {profile.email}
              </a>
              <a
                href={profile.resumeUrl}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Download résumé
              </a>
            </div>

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
          </aside>
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <Container>
          <h2 className="font-display text-3xl font-medium tracking-tight">
            Experience
          </h2>
          <ExperienceList />
        </Container>
      </section>

      <ContactCta
        title="Let's talk about your product."
        body="Open to senior and lead product design roles, and a few select consulting engagements each year."
      />
    </>
  );
}
