import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <section className="py-32 sm:py-44">
      <Container>
        <p className="index-num">404</p>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
          This page is an unhandled edge case.
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          Which, as a designer, I find mildly embarrassing. Let&apos;s get you
          somewhere useful.
        </p>
        <Link
          href="/"
          className="mt-10 btn btn-primary"
        >
          Back to home
        </Link>
      </Container>
    </section>
  );
}
