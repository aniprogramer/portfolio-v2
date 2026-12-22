import Link from "next/link";
import { getAdjacentProjects } from "@/data/portfolio";

export function ProjectNavigation({ slug }: { slug: string }) {
  const { prev, next } = getAdjacentProjects(slug);
  const link =
    "group flex min-h-12 flex-col gap-4 rounded-3xl border border-line bg-white/[0.02] p-7 transition-colors duration-300 hover:border-gold/50 hover:bg-white/[0.04] md:p-10";
  const label = "eyebrow transition-colors group-hover:text-gold";
  const title = "font-display text-4xl leading-none text-fg md:text-6xl";

  return (
    <nav
      aria-label="Project navigation"
      className="mx-auto grid max-w-[1440px] gap-4 px-5 py-24 sm:px-8 md:grid-cols-2 lg:px-12"
    >
      {prev ? (
        <Link href={`/projects/${prev.slug}`} className={link}>
          <span className={label}>← Previous project</span>
          <span className={title}>{prev.title}</span>
        </Link>
      ) : (
        <div className="hidden md:block" />
      )}
      {next ? (
        <Link href={`/projects/${next.slug}`} className={`${link} md:items-end md:text-right`}>
          <span className={label}>Next project →</span>
          <span className={title}>{next.title}</span>
        </Link>
      ) : (
        <div className="hidden md:block" />
      )}
    </nav>
  );
}
