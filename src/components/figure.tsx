import Image from "next/image";
import type { Img } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

export function Figure({ image, className }: { image: Img; className?: string }) {
  const tall = image.height / image.width > 1.4;
  return (
    <Reveal as="div" className={cn("w-full", className)}>
      <figure>
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className={cn("h-auto w-full", tall && "mx-auto max-w-xl")}
          />
        </div>
        {image.caption && (
          <figcaption className="mt-3 text-sm leading-relaxed text-muted-2">
            {image.caption}
          </figcaption>
        )}
      </figure>
    </Reveal>
  );
}
