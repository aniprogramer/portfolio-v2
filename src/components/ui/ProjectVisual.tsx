import Image from "next/image";
import type { Project } from "@/data/portfolio";

/** Real screenshot in a window frame when the project has one, otherwise a typographic spec panel. */
export function ProjectVisual({
  project,
  sizes = "(min-width: 1024px) 58vw, 100vw",
  priority = false,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const hero = project.media?.hero;

  if (hero) {
    return (
      <div className="relative w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-line bg-white/[0.03] px-4 py-3">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate font-mono text-[0.62rem] uppercase tracking-[0.16em] text-dim">
            {project.title}
          </span>
        </div>
        <Image
          src={hero.src}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-bg/50 to-transparent" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${project.title}: ${project.specs.join(", ")}`}
      className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-6 md:aspect-[16/10] md:p-9"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:2.75rem_2.75rem] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(249,232,162,0.16),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-20 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(84,119,146,0.35),transparent_62%)]"
      />
      {/* Concentric rings, echoing the hero object */}
      <div aria-hidden="true" className="absolute right-[8%] top-1/2 h-[70%] aspect-square -translate-y-1/2 rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute right-[14%] top-1/2 h-[46%] aspect-square -translate-y-1/2 rounded-full border border-gold/30" />

      <div className="relative flex items-start justify-between font-mono text-[0.64rem] uppercase tracking-[0.18em] text-dim">
        <span>{project.number}</span>
        <span className="text-gold">{project.category}</span>
      </div>
      <div className="relative max-w-[16ch] font-display text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.92] text-fg text-balance">
        {project.title}
      </div>
      <div className="relative flex flex-wrap gap-2">
        {project.specs.map((s) => (
          <span
            key={s}
            className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
