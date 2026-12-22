"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/ui/Navigation";
import { PageBackdrop } from "@/components/ui/PageBackdrop";

const ease = [0.16, 1, 0.3, 1] as const;
const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

const noop = () => () => {};

// Next renders this file for every unmatched URL and for notFound() calls, with a real 404 status.
export default function NotFound() {
  // Prerendered, so the server cannot know the requested URL; read it on the client after hydration.
  const pathname = useSyncExternalStore(noop, () => window.location.pathname, () => "");

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-bg text-fg">
      <PageBackdrop />
      <Navigation />

      <section className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-20 pt-32 sm:px-8 lg:px-12">
        <motion.div {...reveal(0.1)} className="eyebrow mb-6 text-gold">
          Error {"//"} route_not_found {"//"} http 404
        </motion.div>

        <h1 className="flex items-center text-[clamp(8rem,30vw,28rem)] leading-[0.8] tracking-[-0.04em]">
          <motion.span {...reveal(0.2)}>4</motion.span>
          <motion.span {...reveal(0.3)} className="gold-text relative inline-flex items-center justify-center italic">
            0
          </motion.span>
          <motion.span {...reveal(0.4)}>4</motion.span>
        </h1>

        <motion.div {...reveal(0.55)} className="mt-12 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <h2 className="font-display text-4xl leading-none md:text-6xl">This page does not exist.</h2>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              The link may be broken, or the page may have moved. Nothing is wrong with your connection; this route was
              never registered in this build.
            </p>
            <pre className="overflow-x-auto border-l-2 border-gold py-1 pl-4 font-mono text-xs text-muted sm:text-sm">
              <span className="text-gold">GET</span> <span className="break-all">{pathname}</span>
              {"\n"}
              <span className="text-dim">{"->"}</span> 404 Not Found · no handler matched
            </pre>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
            <Link
              href="/"
              className="flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold px-8 text-[0.9rem] font-medium text-[#0b0d0f] transition-colors hover:bg-white"
            >
              Back to home <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/projects"
              className="glass flex min-h-12 items-center justify-center gap-3 rounded-full px-8 text-[0.9rem] transition-colors hover:border-gold/60 hover:text-gold"
            >
              View projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
