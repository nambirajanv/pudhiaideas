import Link from "next/link";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/cn";

export function ProjectCard({
  project,
  index,
  size = "default",
}: {
  project: Project;
  index: number;
  size?: "default" | "large";
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card animate-fade-up",
        size === "large" ? "sm:col-span-2" : ""
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br transition-transform duration-500 ease-out group-hover:scale-[1.03]",
          project.cover.className
        )}
      >
        <div className="absolute inset-0 flex items-end p-6">
          <span className="font-display text-4xl font-medium text-white/90 drop-shadow-sm sm:text-5xl">
            {project.company}
          </span>
        </div>
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-balance">
          {project.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-muted">
          {project.tagline}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-sm font-medium text-accent">
          <span>Read case study</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
