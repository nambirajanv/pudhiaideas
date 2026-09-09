import Link from "next/link";
import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/data";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-[17px] font-medium tracking-tight"
        >
          {profile.name}
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-foreground/70 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-full border border-border px-4 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent sm:inline-block"
          >
            Say hello
          </a>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
