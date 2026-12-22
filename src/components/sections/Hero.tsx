"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";
import { LocalTime } from "@/components/ui/LocalTime";
import { getSkipIntro, subscribeNoop } from "@/lib/intro";

const ease = [0.16, 1, 0.3, 1] as const;

/** 0 at the top of the page, 1 once most of the first screen has scrolled by. */
const progress = (y: number) => Math.min(Math.max(y / (window.innerHeight * 0.75), 0), 1);

/** One letter of the name: as you scroll, each lifts, tips and dissolves a little after the one before. */
function Letter({ char, i, scrollY, className = "" }: { char: string; i: number; scrollY: MotionValue<number>; className?: string }) {
  const reduced = useReducedMotion();
  const t = useTransform(scrollY, (v) => {
    if (reduced || typeof window === "undefined") return 0;
    return Math.min(Math.max((progress(v) - i * 0.045) / 0.6, 0), 1);
  });
  const y = useTransform(t, (v) => `${-v * (0.22 + i * 0.035)}em`);
  const rotate = useTransform(t, (v) => v * (i % 2 ? 9 : -9));
  const opacity = useTransform(t, [0, 0.3, 1], [1, 0.9, 0]);
  const filter = useTransform(t, (v) => (v > 0.01 ? `blur(${v * 12}px)` : "none"));

  return (
    <motion.span style={{ y, rotate, opacity, filter }} className={`inline-block ${className}`}>
      {char}
    </motion.span>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  // The two lines pull apart as the page moves.
  const left = useTransform(scrollY, (v) => (reduced || typeof window === "undefined" ? "0vw" : `${-progress(v) * 6}vw`));
  const right = useTransform(scrollY, (v) => (reduced || typeof window === "undefined" ? "0vw" : `${progress(v) * 14}vw`));
  // The masks that power the intro reveal would clip the letters on scroll, so drop them once it has played.
  const [revealed, setRevealed] = useState(false);
  // Wait for the preloader on a first visit; start almost immediately on repeat visits.
  // The server/hydration snapshot is null, so nothing animates until we know which case applies.
  const skip = useSyncExternalStore<boolean | null>(subscribeNoop, getSkipIntro, () => null);
  const ready = skip !== null;
  const d = skip ? 0.05 : 1.75;

  const line = (i: number) => ({
    initial: { y: "112%" },
    animate: { y: ready ? "0%" : "112%" },
    transition: { duration: 1.25, ease, delay: d + i * 0.12 },
  });
  const fade = (i: number, y = 18) => ({
    initial: { opacity: 0, y },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : y },
    transition: { duration: 0.9, ease, delay: d + 0.45 + i * 0.1 },
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-6 pt-28 sm:px-8 max-md:pt-[max(7rem,34svh)] lg:px-12"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end gap-8 pb-10 sm:gap-10">
        <motion.p {...fade(0)} data-globe-floor className="flex items-center gap-4 text-[0.95rem] text-muted sm:text-base">
          <span aria-hidden="true" className="h-px w-8 bg-gold/70" />
          <span>
            <span className="text-fg">Incoming Analyst</span> at Deloitte India
          </span>
        </motion.p>

        <h1 className="font-display text-[clamp(5.5rem,20vw,19rem)] leading-[0.8] tracking-[-0.035em] text-fg">
          <span className="sr-only">{portfolioData.name}, </span>
          <motion.span style={{ x: left }} className={`block pb-[0.1em] -mb-[0.1em] ${revealed ? "" : "overflow-hidden"}`} aria-hidden="true">
            <motion.span className="block will-change-transform" {...line(0)}>
              {[..."Aniket"].map((c, i) => (
                <Letter key={i} char={c} i={i} scrollY={scrollY} />
              ))}
            </motion.span>
          </motion.span>
          <motion.span style={{ x: right }} className={`block pb-[0.14em] -mb-[0.1em] ${revealed ? "" : "overflow-hidden"}`} aria-hidden="true">
            <motion.span
              className="block will-change-transform sm:pl-[0.5em]"
              {...line(1)}
              onAnimationComplete={() => ready && setRevealed(true)}
            >
              <em>
                <Letter char="D" i={2} scrollY={scrollY} className="gold-text -mx-[0.05em] px-[0.05em]" />
                <Letter char="e" i={3} scrollY={scrollY} className="gold-text -mx-[0.05em] px-[0.05em]" />
              </em>
              <Letter char="." i={4} scrollY={scrollY} className="ml-[0.06em] text-fg" />
            </motion.span>
          </motion.span>
        </h1>

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <motion.p
            {...fade(1)}
            className="text-balance text-lg leading-relaxed text-muted sm:text-xl lg:col-span-5"
          >
            <span className="text-fg">Software engineer</span> building full-stack, AI and real-time
            systems, from the interface down to the database.
          </motion.p>

          <motion.div {...fade(2)} className="flex flex-wrap items-center gap-3 lg:col-span-7 lg:justify-end">
            <Magnetic>
              <a
                href="#work"
                className="group flex min-h-12 items-center gap-3 rounded-full bg-gold px-6 text-[0.9rem] font-medium text-[#0b0d0f] transition-colors duration-300 hover:bg-white"
              >
                Selected work
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="glass flex min-h-12 items-center gap-2 rounded-full px-6 text-[0.9rem] text-fg transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                Get in touch
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* Metadata rail */}
      <motion.div
        {...fade(3, 0)}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-2 items-center gap-4 border-t border-line pt-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted sm:grid-cols-3"
      >
        <div className="flex flex-col gap-1">
          <span className="text-dim">Based in</span>
          <span className="text-fg">
            {portfolioData.location} · <LocalTime />
          </span>
        </div>
        <div className="hidden flex-col items-center gap-2 sm:flex">
          <span className="text-dim">Scroll</span>
          <span className="relative block h-8 w-px overflow-hidden bg-line">
            <motion.span
              className="absolute inset-x-0 top-0 h-3 bg-gold"
              animate={{ y: ["-100%", "260%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <span className="text-dim">Focus</span>
          <span className="text-fg">Full-stack · AI · Real-time</span>
        </div>
      </motion.div>
    </section>
  );
}
