import { Container } from "@/components/container";
import { profile, social } from "@/lib/data";

const icons: Record<string, React.ReactNode> = {
  Email: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      d="M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7"
    />
  ),
  LinkedIn: (
    <path
      fill="currentColor"
      d="M4.5 3h15A1.5 1.5 0 0 1 21 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-15A1.5 1.5 0 0 1 4.5 3Zm2.2 6.9V18h2.6V9.9H6.7Zm1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM10.8 9.9V18h2.6v-4.3c0-1.1.3-2.2 1.7-2.2 1.3 0 1.3 1.3 1.3 2.3V18H19v-4.8c0-2.4-.5-4.2-3.3-4.2-1.3 0-2.2.7-2.6 1.4V9.9h-2.3Z"
    />
  ),
  Résumé: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4v11m0 0-4-4m4 4 4-4M5 19.5h14"
    />
  ),
};

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col-reverse gap-6 py-10 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name} · {profile.location}
        </p>
        <div className="flex items-center gap-2">
          {social.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                title={link.label}
                className="flex size-9 items-center justify-center rounded-lg border border-border transition-colors hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
                  {icons[link.label]}
                </svg>
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
