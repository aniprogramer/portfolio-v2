"use client";

import { getAdjacentProjects, type Project } from "@/data/portfolio";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Modal } from "@/components/ui/Modal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export function CaseStudyModal({
  project,
  onSelect,
  onClose,
}: {
  project: Project;
  onSelect: (slug: string) => void;
  onClose: () => void;
}) {
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <Modal label={`Case study · ${project.title}`} contentKey={project.slug} onClose={onClose}>
      {/* key: restart the reveal animations when moving between projects */}
      <article key={project.slug}>
        <header className="flex flex-col gap-4 px-5 py-8 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.18em]">
            <span className="text-gold">{project.number}</span>
            <span className="text-muted">{project.category}</span>
            <span className="text-dim">· {project.year} · {project.status}</span>
          </div>
          <h2 className="break-words text-[clamp(2.6rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.03em]">{project.title}</h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{project.subtitle ?? project.shortDescription}</p>
        </header>
        <div className="group px-5 sm:px-8 lg:px-12">
          <ProjectVisual project={project} sizes="(min-width: 1120px) 1024px, 100vw" />
        </div>
        <CaseStudy project={project} compact />
        <nav aria-label="More projects" className="flex justify-between gap-3 border-t border-line px-5 py-6 sm:px-8 lg:px-12">
          {[prev, next].map((p, i) =>
            p ? (
              <button
                key={p.slug}
                type="button"
                onClick={() => onSelect(p.slug)}
                className={`glass flex min-h-14 cursor-pointer flex-col justify-center rounded-2xl px-5 py-3 hover:text-gold ${i ? "ml-auto items-end" : "items-start"}`}
              >
                <span className="eyebrow">{i ? "Next →" : "← Previous"}</span>
                <span className="font-display text-xl">{p.title}</span>
              </button>
            ) : null,
          )}
        </nav>
      </article>
    </Modal>
  );
}
