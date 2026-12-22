"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard, TiltLayer } from "@/components/ui/TiltCard";
import { CircularBadge } from "@/components/ui/CircularBadge";

/** The profile photo. Swap this one path to change it everywhere. */
const PORTRAIT = "/images/profile.jpg";

function Word({
  word,
  index,
  total,
  progress,
  emphasis,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  emphasis: boolean;
}) {
  const start = index / total;
  const end = Math.min(start + 1.6 / total, 1);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={emphasis ? "gold-text italic" : undefined}
    >
      {word}{" "}
    </motion.span>
  );
}

function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p
      ref={ref}
      className="font-display text-[clamp(2.1rem,4.7vw,4.6rem)] leading-[1.06] tracking-[-0.02em] text-fg"
    >
      {words.map((w, i) => (
        <Word
          key={`${w}-${i}`}
          word={w}
          index={i}
          total={words.length}
          progress={scrollYProgress}
          emphasis={i >= words.length - 3}
        />
      ))}
    </p>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-x-clip px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-14 lg:col-span-7">
          <Reveal>
            <div className="eyebrow flex items-center gap-4">
              <span className="text-gold">01</span>
              <span className="h-px w-10 bg-line" />
              About
            </div>
          </Reveal>

          <Statement text={portfolioData.about} />

          <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {portfolioData.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.07} className="bg-bg/80 p-6 backdrop-blur-md sm:p-7">
                <dt className="eyebrow mb-3">{f.label}</dt>
                <dd className="font-display text-2xl leading-snug text-fg sm:text-[1.7rem]">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="flex items-start justify-center lg:col-span-5 lg:justify-end lg:pt-24">
          <Reveal y={50} className="w-full max-w-[440px]">
            <TiltCard max={8} className="w-full rounded-[2rem]">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
                <Image
                  src={PORTRAIT}
                  alt="Portrait of Aniket De"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="select-none object-cover object-[47%_center] grayscale contrast-[1.08] brightness-[0.92] transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 max-md:grayscale-0 max-md:brightness-100 max-md:contrast-100 [@media(hover:none)]:grayscale-0 [@media(hover:none)]:brightness-100 [@media(hover:none)]:contrast-100"
                  draggable={false}
                />
                {/* Cool duotone grade pulls the photo into the site's palette. */}
                <div className="pointer-events-none absolute inset-0 bg-[#3d5a73] mix-blend-color transition-opacity duration-700 group-hover:opacity-0 max-md:opacity-0 [@media(hover:none)]:opacity-0" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <div className="font-display text-3xl leading-none text-fg">Aniket De</div>
                    <div className="eyebrow mt-2">Software Engineer</div>
                  </div>
                </div>
              </div>

              <TiltLayer depth={55} className="absolute -left-4 top-10 sm:-left-8">
                <div className="glass animate-float-y rounded-2xl bg-bg/90 px-4 py-3">
                  <div className="eyebrow text-[0.62rem]">Location</div>
                  <div className="mt-1 text-sm text-fg">Mangalore, IN</div>
                </div>
              </TiltLayer>
              <TiltLayer depth={80} className="absolute -right-3 top-1/2 sm:-right-8">
                <div
                  className="glass animate-float-y rounded-2xl bg-bg/90 px-4 py-3"
                  style={{ animationDelay: "-2.5s" }}
                >
                  <div className="eyebrow text-[0.62rem]">Studying</div>
                  <div className="mt-1 text-sm text-fg">B.E. CSE · Sahyadri</div>
                </div>
              </TiltLayer>
              <TiltLayer depth={100} className="absolute -bottom-8 -right-2 sm:-right-10">
                <CircularBadge className="h-[7.5rem] w-[7.5rem] rounded-full bg-bg/70 backdrop-blur-md" />
              </TiltLayer>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
