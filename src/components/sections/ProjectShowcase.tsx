import Link from "next/link";
import { getFeaturedProjects, getProjects, type Project } from "@/data/portfolio";
import { Reveal, MaskLine } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

function Featured({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article className="group relative">
      <Reveal>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`View case study: ${project.title}`}
              className="block rounded-3xl"
            >
              <TiltCard max={5} className="rounded-3xl">
                <ProjectVisual project={project} priority={index === 0} />
              </TiltCard>
            </Link>
          </div>

          <div className={`flex flex-col gap-7 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
            <div className="flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.18em]">
              <span className="text-gold">{project.number}</span>
              <span className="h-px w-8 bg-line" />
              <span className="text-muted">{project.category}</span>
              {project.year && <span className="text-dim">· {project.year}</span>}
            </div>

            <h3 className="font-display text-[clamp(3rem,6vw,5.6rem)] leading-[0.92] text-fg">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors duration-300 hover:text-gold focus-visible:outline-offset-8"
              >
                {project.title}
              </Link>
            </h3>

            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              {project.subtitle ?? project.shortDescription}
            </p>

            <ul className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 6).map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted"
                >
                  {t}
                </li>
              ))}
              {project.technologies.length > 6 && (
                <li className="px-1 py-1 font-mono text-[0.64rem] text-dim">+{project.technologies.length - 6}</li>
              )}
            </ul>

            <Link
              href={`/projects/${project.slug}`}
              className="group/cta mt-1 flex w-fit items-center gap-4 text-[0.95rem] text-fg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover/cta:border-gold group-hover/cta:bg-gold group-hover/cta:text-[#0b0d0f]">
                <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:rotate-45">
                  →
                </span>
              </span>
              Read the case study
            </Link>
          </div>
        </div>
      </Reveal>
    </article>
  );
}

export function ProjectShowcase() {
  const featured = getFeaturedProjects();
  const others = getProjects().filter((p) => !p.featured);

  return (
    <section id="work" className="relative px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-20 flex flex-col gap-10 md:mb-28 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <Reveal>
              <div className="eyebrow flex items-center gap-4">
                <span className="text-gold">04</span>
                <span className="h-px w-10 bg-line" />
                Work
              </div>
            </Reveal>
            <h2 className="text-[clamp(4rem,14vw,14rem)] leading-[0.82] tracking-[-0.035em] text-fg">
              <MaskLine>Selected</MaskLine>
              <MaskLine delay={0.1}>
                <em className="gold-text pr-[0.06em]">work</em>
                <span className="align-top font-mono text-[0.12em] tracking-normal text-dim">
                  {" "}
                  ({String(getProjects().length).padStart(2, "0")})
                </span>
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="glass group flex w-fit items-center gap-3 rounded-full px-6 py-3.5 text-[0.9rem] text-fg transition-colors hover:border-gold/60 hover:text-gold"
            >
              All projects
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="flex flex-col gap-28 md:gap-40">
          {featured.map((p, i) => (
            <Featured key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="mt-32 md:mt-44">
          <Reveal>
            <div className="eyebrow mb-8 flex items-center gap-4">
              Also built
              <span className="h-px flex-1 bg-line" />
            </div>
          </Reveal>
          <ol className="border-t border-line">
            {others.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.05} className="border-b border-line">
                <Link
                  href={`/projects/${p.slug}`}
                  className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-3 py-8 md:py-10"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 rounded-2xl bg-gradient-to-r from-white/[0.05] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                  <span className="col-span-2 font-mono text-xs tracking-[0.18em] text-dim transition-colors group-hover:text-gold md:col-span-1">
                    {p.number}
                  </span>
                  <h3 className="col-span-10 font-display text-[clamp(1.9rem,4vw,3.6rem)] leading-none text-fg transition-transform duration-500 ease-out group-hover:translate-x-3 md:col-span-5">
                    {p.title}
                  </h3>
                  <span className="col-span-10 col-start-3 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted md:col-span-3 md:col-start-auto">
                    {p.category}
                  </span>
                  <span className="hidden font-mono text-[0.64rem] uppercase tracking-[0.12em] text-dim md:col-span-2 md:block">
                    {p.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <span className="col-span-12 flex justify-end md:col-span-1">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-[#0b0d0f]">
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45">
                        →
                      </span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
