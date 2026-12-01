import Image from "next/image";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/cn";

export function ProjectCover({
  project,
  className,
  preload = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  project: Project;
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  const { cover } = project;
  return (
    <div className={cn("relative w-full overflow-hidden bg-card", className)}>
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes={sizes}
        preload={preload}
        style={cover.position ? { objectPosition: cover.position } : undefined}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
