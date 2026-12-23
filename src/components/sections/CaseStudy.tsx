import Image from "next/image";
import type { Note, Project } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-4 leading-relaxed text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden="true" className="font-mono text-gold">
            +
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="div">
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-mono text-xs text-gold">{index}</span>
        <h3 className="font-display text-4xl leading-none text-fg md:text-5xl">{title}</h3>
      </div>
      {children}
    </Reveal>
  );
}

function Notes({ items }: { items: Note[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
      {items.map((n) => (
        <div key={n.title} className="bg-bg/90 p-6 sm:p-7 sm:[&:last-child:nth-child(odd)]:col-span-2">
          <dt className="eyebrow mb-3 text-gold">{n.title}</dt>
          <dd className="leading-relaxed text-muted">{n.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Everything below a project's headline. Shared by the project page and the journey pop-up. */
export function CaseStudy({ project, compact = false }: { project: Project; compact?: boolean }) {
  let n = 0;
  const idx = () => String(++n).padStart(2, "0");

  return (
    <>
        {/* Details */}
        <section className={`mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-5 ${compact ? "py-10" : "py-20"} sm:px-8 md:grid-cols-12 lg:px-12`}>
          <aside className="flex flex-col gap-12 md:col-span-4">
            <div className={`flex flex-col gap-12 md:sticky ${compact ? "md:top-6" : "md:top-28"}`}>
              {(project.links?.github || project.links?.live) && (
                <div className="flex flex-col gap-3 font-mono text-sm uppercase tracking-[0.16em]">
                  {project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white">
                      Live demo ↗
                    </a>
                  )}
                  {project.links.github && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white">
                      Source ↗
                    </a>
                  )}
                </div>
              )}
              {project.technologies.length > 0 && (
                <div className="flex flex-col gap-7">
                  <h2 className="eyebrow !font-mono !text-[0.72rem]">Technologies</h2>
                  {(project.techGroups ?? [{ label: "", items: project.technologies }]).map((g) => (
                    <div key={g.label} className="flex flex-col gap-3">
                      {g.label && <div className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-gold">{g.label}</div>}
                      <ul className="flex flex-wrap gap-2">
                        {g.items.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[0.8rem] text-fg/90"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>

          <div className="flex flex-col gap-24 md:col-span-8">
            <Section index={idx()} title="Overview">
              <p className="text-balance font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.25] text-fg/90">
                {project.overview ?? project.thesis}
              </p>
            </Section>
            {project.problem && (
              <Section index={idx()} title="Problem">
                <p className="text-lg leading-relaxed text-muted">{project.problem}</p>
              </Section>
            )}
            {project.features && (
              <Section index={idx()} title="Key features">
                <Notes items={project.features} />
              </Section>
            )}
            {project.architecture && (
              <Section index={idx()} title="Architecture">
                <ol className="flex flex-col">
                  {project.architecture.map((c, i) => (
                    <li key={c.name} className="flex gap-6 border-t border-line py-6 last:border-b">
                      <span className="pt-1 font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <div className="mb-2 font-display text-2xl text-fg">{c.name}</div>
                        <p className="leading-relaxed text-muted">{c.role}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Section>
            )}
            {project.highlights && (
              <Section index={idx()} title="Implementation highlights">
                <List items={project.highlights} />
              </Section>
            )}
            {project.challenges && (
              <Section index={idx()} title="Engineering decisions">
                <Notes items={project.challenges} />
              </Section>
            )}
            {project.outcomes && (
              <Section index={idx()} title="Notable aspects & outcomes">
                <List items={project.outcomes} />
              </Section>
            )}
            {project.notes && (
              <div className="rounded-3xl border border-gold/30 bg-gold/[0.04] p-7">
                <h3 className="eyebrow mb-3 text-gold">Scope &amp; caveats</h3>
                <p className="leading-relaxed text-muted">{project.notes}</p>
              </div>
            )}
          </div>
        </section>

        {(project.media?.screenshots || project.media?.diagram) && (
          <section aria-label="Gallery" className="mx-auto flex max-w-[1440px] flex-col gap-16 px-5 py-20 sm:px-8 lg:px-12">
            {project.media.screenshots && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.media.screenshots.map((img) => (
                  <Reveal as="div" key={img.src}>
                    <figure className="flex flex-col gap-3">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="h-auto w-full rounded-2xl border border-line"
                      />
                      {img.caption && <figcaption className="eyebrow">{img.caption}</figcaption>}
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}
            {project.media.diagram && (
              <figure className="flex flex-col items-center gap-3">
                <Image
                  src={project.media.diagram.src}
                  alt={project.media.diagram.alt}
                  width={project.media.diagram.width}
                  height={project.media.diagram.height}
                  sizes="(min-width: 1024px) 900px, 100vw"
                  className="h-auto w-full max-w-[900px] rounded-2xl border border-line"
                />
                {project.media.diagram.caption && <figcaption className="eyebrow">{project.media.diagram.caption}</figcaption>}
              </figure>
            )}
          </section>
        )}
    </>
  );
}
