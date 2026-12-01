import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <section className="py-32 sm:py-44">
      <Container>
        <p className="font-display text-sm italic text-accent">404</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-medium tracking-tight text-balance sm:text-6xl">
          This page is an unhandled edge case.
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          Which, as a designer, I find mildly embarrassing. Let&apos;s get you
          somewhere useful.
        </p>
        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Back to home
        </Link>
      </Container>
    </section>
  );
}
