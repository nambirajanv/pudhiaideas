import Link from "next/link";
import type { Project } from "@/lib/data";
import { ProjectCover } from "@/components/project-cover";

export function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  return (
    <Link href={`/work/${project.slug}`} className="group flex flex-col">
      <div className="overflow-hidden rounded-2xl border border-border">
        <ProjectCover
          project={project}
          className={featured ? "aspect-[8/5] md:aspect-[2/1]" : "aspect-[8/5]"}
          sizes={featured ? "(min-width: 1024px) 1024px, 100vw" : undefined}
          preload={index === 0}
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4 text-sm text-muted-2">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")} — {project.company}
        </span>
        <span>{project.platform}</span>
      </div>
      <h3 className={`mt-2 font-display ${featured ? "text-2xl md:text-3xl" : "text-2xl"} font-medium leading-snug tracking-tight text-balance transition-colors group-hover:text-accent`}>
        {project.title}
      </h3>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
        {project.tagline}
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full border border-border px-2.5 py-1">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
