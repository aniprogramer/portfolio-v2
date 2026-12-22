"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Reveal, MaskLine } from "@/components/ui/Reveal";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section id="experience" className="relative px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 flex flex-col gap-6 md:mb-24">
          <Reveal>
            <div className="eyebrow flex items-center gap-4">
              <span className="text-gold">02</span>
              <span className="h-px w-10 bg-line" />
              Experience
            </div>
          </Reveal>
          <h2 className="text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.9] text-fg">
            <MaskLine>Where I&apos;ve</MaskLine>
            <MaskLine delay={0.1}>
              <em className="frost-text pr-[0.05em]">built things.</em>
            </MaskLine>
          </h2>
        </div>

        <div ref={ref} className="relative">
          {/* Progress rail */}
          <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[11px]">
            <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-sky via-gold to-gold" />
          </div>

          <ol className="flex flex-col gap-20 md:gap-28">
            {portfolioData.experience.map((item, i) => (
              <li key={item.company} className="relative grid gap-6 pl-9 md:grid-cols-12 md:gap-10 md:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-3 h-[15px] w-[15px] rounded-full border border-gold bg-bg md:left-1 md:top-5"
                >
                  <span className="absolute inset-[3px] rounded-full bg-gold" />
                </span>

                <Reveal className="md:col-span-3">
                  <div className="md:sticky md:top-32">
                    <div className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-none text-fg">{item.period}</div>
                    <div className="eyebrow mt-3 text-gold">{item.range ?? item.period}</div>
                    <span className="mt-5 inline-block rounded-full border border-line px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                      {item.type}
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.08} className="md:col-span-9">
                  <div className="glass rounded-[2rem] p-7 transition-colors duration-500 hover:border-white/20 sm:p-10">
                    <div className="eyebrow">{item.role}</div>
                    <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] text-fg">
                      {item.company}
                    </h3>
                    <ul className="mt-8 flex flex-col gap-4">
                      {item.description.map((d) => (
                        <li key={d} className="flex gap-4 text-[0.98rem] leading-relaxed text-muted sm:text-base">
                          <span aria-hidden="true" className="mt-0.5 font-mono text-gold">
                            +
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <div aria-hidden="true" className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">
                      0{i + 1} / 0{portfolioData.experience.length}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
