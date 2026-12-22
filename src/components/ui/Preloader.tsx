"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { getSkipIntro, markIntroSeen, subscribeNoop } from "@/lib/intro";

const DURATION = 1400;

export function Preloader() {
  // Server snapshot is false so the overlay is in the initial HTML; returning visitors drop it right after hydration.
  const skip = useSyncExternalStore(subscribeNoop, getSkipIntro, () => false);
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const visible = !skip && !done;

  useEffect(() => {
    if (skip) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    let timer = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timer = window.setTimeout(() => {
          setDone(true);
          markIntroSeen();
          root.style.overflow = "";
        }, 220);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      root.style.overflow = "";
    };
  }, [skip]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg px-6 py-8 sm:px-10 sm:py-10"
        >
          <div className="flex items-center justify-between text-fg">
            <div className="flex items-center gap-3">
              <Logo className="h-6 w-6" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Aniket De</span>
            </div>
            <span className="eyebrow hidden sm:block">Portfolio / 2026</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="font-display text-[clamp(6rem,24vw,22rem)] leading-[0.78] tracking-tight text-fg tabular-nums">
              {String(count).padStart(2, "0")}
              <span className="gold-text">%</span>
            </div>
            <div className="mb-3 hidden max-w-[16rem] text-right font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.18em] text-muted sm:block">
              Compiling the
              <br />
              portfolio
            </div>
          </div>

          <div className="absolute inset-x-6 bottom-0 h-px bg-line sm:inset-x-10">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-frost via-sky to-gold"
              style={{ scaleX: count / 100 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
