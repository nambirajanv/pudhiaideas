import type { Project } from "@/lib/data";
import { cn } from "@/lib/cn";

/**
 * Illustrated UI-mockup covers. They pick up the theme via CSS classes in
 * globals.css (.m-paper, .m-line, .m-ink, ...) so they work in light & dark.
 * Replace with a real screenshot by swapping this component for <Image />.
 */
export function ProjectCover({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const Art = art[project.cover.variant];
  return (
    <div
      className={cn(
        `tone-${project.cover.tone} relative w-full overflow-hidden bg-[var(--tone-bg)]`,
        className
      )}
    >
      <svg
        viewBox="0 0 800 500"
        className="cover-art absolute inset-0 size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <Art />
      </svg>
    </div>
  );
}

function Window({
  x,
  y,
  w,
  h,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="14" className="m-paper m-shadow" />
      <rect width={w} height={h} rx="14" className="m-line" fill="none" />
      <circle cx="20" cy="20" r="4" className="m-faint" />
      <circle cx="34" cy="20" r="4" className="m-faint" />
      <circle cx="48" cy="20" r="4" className="m-faint" />
      <line x1="0" x2={w} y1="40" y2="40" className="m-line" />
      {children}
    </g>
  );
}

const Bar = ({ x, y, w, cls = "m-faint", h = 8 }: { x: number; y: number; w: number; cls?: string; h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} className={cls} />
);

function Ledger() {
  const rows = [96, 136, 318, 354];
  return (
    <g className="float">
      <Window x={90} y={70} w={620} h={400}>
        {/* toolbar */}
        <Bar x={24} y={58} w={120} cls="m-muted" />
        <rect x={500} y={52} width={96} height={22} rx={11} className="m-ink" />
        {/* plain rows */}
        {rows.map((y) => (
          <g key={y}>
            <Bar x={24} y={y} w={90} />
            <Bar x={150} y={y} w={160} />
            <Bar x={520} y={y} w={76} cls="m-muted" />
          </g>
        ))}
        {/* grouped match card */}
        <g transform="translate(14 172)">
          <rect width={592} height={118} rx={12} className="m-tint" />
          <rect width={592} height={118} rx={12} className="m-ink-line" fill="none" />
          <rect x={12} y={14} width={4} height={90} rx={2} className="m-ink" />
          {[22, 50, 78].map((y) => (
            <g key={y}>
              <Bar x={30} y={y} w={80} />
              <Bar x={136} y={y} w={140} />
              <Bar x={506} y={y} w={70} cls="m-muted" />
            </g>
          ))}
          <rect x={330} y={42} width={120} height={28} rx={14} className="m-paper" />
          <rect x={330} y={42} width={120} height={28} rx={14} className="m-ink-line" fill="none" />
          <Bar x={346} y={52} w={56} cls="m-ink" />
          <circle cx={430} cy={56} r={5} className="m-ink" />
        </g>
      </Window>
    </g>
  );
}

function Phone({ x, y, s = 1, front = false }: { x: number; y: number; s?: number; front?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={front ? 1 : 0.7}>
      <rect width={200} height={400} rx={30} className="m-paper m-shadow" />
      <rect width={200} height={400} rx={30} className="m-line" fill="none" />
      <rect x={76} y={14} width={48} height={8} rx={4} className="m-faint" />
      {/* progress */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={24 + i * 54} y={44} width={46} height={5} rx={2.5} className={i < 2 ? "m-ink" : "m-faint"} />
      ))}
      <Bar x={24} y={74} w={120} h={12} cls="m-muted" />
      <Bar x={24} y={96} w={90} />
      {/* chart card */}
      <rect x={24} y={124} width={152} height={112} rx={14} className="m-tint" />
      <path d="M38 210 L66 188 L92 198 L120 160 L162 146" className="m-ink-stroke" fill="none" />
      <circle cx={162} cy={146} r={5} className="m-ink" />
      <Bar x={24} y={256} w={140} />
      <Bar x={24} y={274} w={110} />
      {/* lock row */}
      <rect x={24} y={300} width={152} height={30} rx={8} className="m-line" fill="none" />
      <rect x={34} y={310} width={10} height={10} rx={2} className="m-muted" />
      <Bar x={52} y={311} w={80} />
      <rect x={24} y={344} width={152} height={36} rx={18} className="m-ink" />
    </g>
  );
}

function Onboarding() {
  return (
    <g className="float">
      <Phone x={170} y={110} s={0.85} />
      <Phone x={460} y={110} s={0.85} />
      <Phone x={300} y={60} front />
    </g>
  );
}

function Triage() {
  const items = [
    { y: 0, urgent: true, sel: true },
    { y: 70, urgent: true },
    { y: 140 },
    { y: 210 },
    { y: 280 },
  ];
  return (
    <g className="float">
      <Window x={80} y={60} w={640} h={410}>
        <g transform="translate(20 58)">
          {items.map(({ y, urgent, sel }) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <rect width={250} height={58} rx={10} className={sel ? "m-tint" : "m-paper"} />
              <rect width={250} height={58} rx={10} className={sel ? "m-ink-line" : "m-line"} fill="none" />
              <rect x={10} y={12} width={4} height={34} rx={2} className={urgent ? "m-ink" : "m-faint"} />
              <Bar x={26} y={16} w={110} cls="m-muted" />
              <Bar x={26} y={34} w={170} />
              <Bar x={200} y={16} w={34} />
            </g>
          ))}
        </g>
        {/* detail pane */}
        <line x1={290} x2={290} y1={40} y2={410} className="m-line" />
        <g transform="translate(314 62)">
          <circle cx={18} cy={18} r={18} className="m-tint" />
          <Bar x={48} y={8} w={140} h={10} cls="m-muted" />
          <Bar x={48} y={26} w={90} />
          <rect x={0} y={60} width={300} height={110} rx={12} className="m-tint" />
          <Bar x={16} y={80} w={240} />
          <Bar x={16} y={98} w={260} />
          <Bar x={16} y={116} w={180} />
          <rect x={0} y={260} width={136} height={34} rx={17} className="m-ink" />
          <rect x={148} y={260} width={100} height={34} rx={17} className="m-line" fill="none" />
          {/* keyboard hint */}
          <rect x={0} y={312} width={22} height={22} rx={5} className="m-line" fill="none" />
          <Bar x={32} y={319} w={80} />
        </g>
      </Window>
    </g>
  );
}

function System() {
  return (
    <g className="float">
      {/* buttons */}
      <g transform="translate(90 80)">
        <rect width={300} height={160} rx={16} className="m-paper m-shadow" />
        <rect width={300} height={160} rx={16} className="m-line" fill="none" />
        <rect x={24} y={28} width={110} height={36} rx={18} className="m-ink" />
        <rect x={146} y={28} width={110} height={36} rx={18} className="m-line" fill="none" />
        <rect x={24} y={86} width={252} height={44} rx={10} className="m-line" fill="none" />
        <Bar x={40} y={104} w={120} />
      </g>
      {/* toggles + chips */}
      <g transform="translate(90 264)">
        <rect width={300} height={160} rx={16} className="m-paper m-shadow" />
        <rect width={300} height={160} rx={16} className="m-line" fill="none" />
        <rect x={24} y={28} width={52} height={28} rx={14} className="m-ink" />
        <circle cx={62} cy={42} r={10} className="m-paper" />
        <rect x={92} y={28} width={52} height={28} rx={14} className="m-faint" />
        <circle cx={106} cy={42} r={10} className="m-paper" />
        {[24, 104, 184].map((x, i) => (
          <rect key={x} x={x} y={90} width={70} height={28} rx={14} className={i === 0 ? "m-tint" : "m-line"} fill={i === 0 ? undefined : "none"} />
        ))}
      </g>
      {/* date picker */}
      <g transform="translate(414 80)">
        <rect width={296} height={344} rx={16} className="m-paper m-shadow" />
        <rect width={296} height={344} rx={16} className="m-line" fill="none" />
        <Bar x={24} y={28} w={110} h={10} cls="m-muted" />
        {Array.from({ length: 35 }).map((_, i) => {
          const cx = 42 + (i % 7) * 36;
          const cy = 84 + Math.floor(i / 7) * 46;
          const inRange = i >= 9 && i <= 13;
          const edge = i === 9 || i === 13;
          return (
            <g key={i}>
              {inRange && <rect x={cx - 18} y={cy - 16} width={36} height={32} className="m-tint" />}
              <circle cx={cx} cy={cy} r={edge ? 15 : 3.5} className={edge ? "m-ink" : "m-faint"} />
            </g>
          );
        })}
      </g>
    </g>
  );
}

const art = {
  ledger: Ledger,
  onboarding: Onboarding,
  triage: Triage,
  system: System,
} satisfies Record<Project["cover"]["variant"], () => React.JSX.Element>;
