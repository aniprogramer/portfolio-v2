"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { getProjects, type ProjectFilter } from "@/data/portfolio";

const FILTER_ORDER: ProjectFilter[] = ["Full Stack", "AI / ML", "Cybersecurity", "Real-Time Systems", "Graphics"];

const projects = getProjects();
// Only categories that have at least one project are rendered.
const filters = FILTER_ORDER.filter((f) => projects.some((p) => p.filters.includes(f)));

export function ProjectsList() {
  const [active, setActive] = useState<ProjectFilter | "All">("All");
  const visible = projects.filter((p) => active === "All" || p.filters.includes(active));

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {["All" as const, ...filters].map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`min-h-11 cursor-pointer rounded-full border px-5 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
              active === f
                ? "border-gold bg-gold text-[#0b0d0f]"
                : "border-line text-muted hover:border-white/30 hover:text-fg"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ol className="border-t border-line">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((p) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-line"
            >
              <Link
                href={`/projects/${p.slug}`}
                className="group relative grid grid-cols-1 gap-x-8 gap-y-4 py-9 md:grid-cols-12 md:items-center"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-4 inset-y-0 -z-10 origin-left scale-x-0 rounded-2xl bg-gradient-to-r from-white/[0.05] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                {p.media?.hero && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface md:col-span-3">
                    <Image
                      src={p.media.hero.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex items-baseline gap-5 md:col-span-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-dim transition-colors group-hover:text-gold">
                    {p.number}
                  </span>
                  <div className="flex min-w-0 flex-col gap-2">
                    <h2 className="font-display text-4xl leading-none transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-5xl">
                      {p.title}
                    </h2>
                    <span className="eyebrow text-gold/90">{p.category}</span>
                  </div>
                </div>
                <p className="leading-relaxed text-muted md:col-span-3">{p.shortDescription}</p>
                <div className="flex flex-col gap-4 md:col-span-2 md:items-end">
                  <ul className="flex flex-wrap gap-1.5 md:justify-end">
                    {p.technologies.slice(0, 4).map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted"
                      >
                        {t}
                      </li>
                    ))}
                    {p.technologies.length > 4 && (
                      <li className="px-1 py-1 font-mono text-[0.6rem] text-dim">+{p.technologies.length - 4}</li>
                    )}
                  </ul>
                  <span className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-gold">
                    View project
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
