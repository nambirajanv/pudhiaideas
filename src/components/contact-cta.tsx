import { Container } from "@/components/container";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/data";

export function ContactCta({
  title = "Have a hard problem worth designing for?",
  body = "I'm always up for a conversation about product, craft, or the occasional spreadsheet that deserves to become something people love using.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border py-24 sm:py-32">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-accent">
            Let&apos;s talk
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            {body}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <CopyEmail email={profile.email} />
            <a
              href={profile.resumeUrl}
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Download résumé
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
