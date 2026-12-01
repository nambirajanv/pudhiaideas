import { Reveal } from "@/components/reveal";
import { experience } from "@/lib/data";

export function ExperienceList() {
  return (
    <ol className="mt-10 border-t border-border">
      {experience.map((job, i) => (
        <Reveal
          as="li"
          key={job.company}
          delay={i * 60}
          className="group grid grid-cols-1 gap-2 border-b border-border py-6 transition-colors sm:grid-cols-[1fr_1.3fr_2fr] sm:items-baseline sm:gap-6"
        >
          <span className="text-sm tabular-nums text-muted-2">{job.period}</span>
          <div>
            <p className="font-medium transition-colors group-hover:text-accent">
              {job.role}
            </p>
            <p className="text-sm text-muted">{job.company}</p>
          </div>
          <p className="text-[15px] leading-relaxed text-muted">{job.summary ?? ""}</p>
        </Reveal>
      ))}
    </ol>
  );
}
