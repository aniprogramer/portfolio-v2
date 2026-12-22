import { Fragment } from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, MaskLine } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

// Tile spans on a 6-column grid. Deliberately uneven so the section reads as composed, not templated.
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-6"];
const EDITORIAL = new Set([0, 5]);

export function Expertise() {
  return (
    <section id="stack" className="relative px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col gap-6 md:mb-20">
          <Reveal>
            <div className="eyebrow flex items-center gap-4">
              <span className="text-gold">03</span>
              <span className="h-px w-10 bg-line" />
              Technical range
            </div>
          </Reveal>
          <h2 className="text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.9] text-fg">
            <MaskLine>The tools</MaskLine>
            <MaskLine delay={0.1}>
              <em className="frost-text pr-[0.05em]">I build with.</em>
            </MaskLine>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {portfolioData.skills.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 3) * 0.08} className={`min-w-0 sm:col-span-1 ${SPANS[i]}`}>
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col gap-8 p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">{cat.name}</span>
                    <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                  </div>

                  {EDITORIAL.has(i) ? (
                    <p className="font-display text-[clamp(1.9rem,3.4vw,3.2rem)] leading-[1.12] text-fg">
                      {cat.skills.map((s, j) => (
                        <Fragment key={s.name}>
                          <span className="whitespace-nowrap">
                            {s.name}
                            {j < cat.skills.length - 1 && <span className="pl-[0.35em] text-gold/80 italic">/</span>}
                          </span>{" "}
                        </Fragment>
                      ))}
                    </p>
                  ) : (
                    <ul className="flex flex-wrap gap-2">
                      {cat.skills.map((s) => (
                        <li
                          key={s.name}
                          className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-[0.85rem] text-fg/90 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
                        >
                          {s.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
