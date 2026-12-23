"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { getProjectBySlug, getProjects, portfolioData } from "@/data/portfolio";
import type { Contributions } from "@/lib/github";
import { ContributionGraph } from "@/components/ui/ContributionGraph";
import { Modal } from "@/components/ui/Modal";
import { Logo } from "@/components/ui/Logo";
import { ViewToggle } from "@/components/ui/ViewToggle";
import { CaseStudyModal } from "./CaseStudyModal";
import { ProjectCard } from "./ProjectCard";
import { journey } from "./progress";
import { CHAPTERS, FADE, PAGE_VH, PROJECT_STOPS, RANGES, SCROLL_VH, STATIONS_VH, vh } from "./keys";

/** Fastest the story may travel, in progress per second (≈170vh/s). */
const MAX_SPEED = 0.1;
/** Chapter rail and arrow keys fly faster; a wheel or touch takes the controls back. */
const TRAVEL_SPEED = 0.6;
const travel = { on: false, to: 0 };

const JourneyScene = dynamic(() => import("./JourneyScene"), { ssr: false });

function Chapter({
  p,
  range: [a, b],
  className = "",
  crisp = false,
  children,
}: {
  p: MotionValue<number>;
  range: [number, number];
  className?: string;
  crisp?: boolean;
  children: React.ReactNode;
}) {
  const f = FADE;
  const opacity = useTransform(p, [a - f, a, b, b + f], [0, 1, 1, 0]);
  const y = useTransform(p, [a - f, a, b, b + f], [48, 0, 0, -48]);
  const blur = useTransform(p, [a - f, a, b, b + f], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.section
      style={{ opacity, y, filter: crisp ? undefined : blur, visibility }}
      className={`pointer-events-none fixed inset-0 z-10 flex px-5 pt-24 sm:px-10 sm:pt-28 wide:px-12 wide:pb-10 wide:pt-14 lg:wide:pl-48 lg:wide:pr-28 ${className}`}
    >
      {children}
    </motion.section>
  );
}

/**
 * A project's own home screen, blurred and dimmed, filling the scene behind its card. The images are
 * blurred ahead of time (public/images/backdrops), so scrolling never pays for a live CSS filter.
 * The fade spans the whole 70vh of travel between two projects, so one melts into the next.
 */
function ProjectBackdrop({ p, range: [a, b], slug }: { p: MotionValue<number>; range: [number, number]; slug: string }) {
  const f = vh(70);
  const opacity = useTransform(p, [a - f, a, b, b + f], [0, 1, 1, 0]);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.div aria-hidden="true" style={{ opacity, visibility }} className="pointer-events-none fixed inset-0 z-[4]">
      <Image src={`/images/backdrops/${slug}.webp`} alt="" fill unoptimized className="object-cover object-top" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0.75),rgba(5,6,10,0.4)_45%,rgba(5,6,10,0.9)_85%)] wide:bg-[linear-gradient(90deg,rgba(5,6,10,0.88),rgba(5,6,10,0.7)_36%,rgba(5,6,10,0.25)_60%,rgba(5,6,10,0.35)),linear-gradient(0deg,rgba(5,6,10,0.7),transparent_30%)]" />
    </motion.div>
  );
}

/** Dark gradient behind chapter text: top-down on portrait screens, left-to-right on landscape. */
const SCRIM = "bg-gradient-to-b from-bg/90 via-bg/55 to-transparent wide:bg-gradient-to-r wide:from-bg/85 wide:via-bg/30";

function Eyebrow({ n, title }: { n: string; title: string }) {
  return (
    <div className="eyebrow flex items-center gap-4">
      <span className="text-gold">Chapter {n}</span>
      <span className="h-px w-10 bg-line" />
      {title}
    </div>
  );
}

export function Journey({ contributions }: { contributions: Contributions | null }) {
  const router = useRouter();
  const p = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [pct, setPct] = useState(0);
  // Pop-up over the journey: a project slug, or "github". Visitors never leave the page.
  const [popup, setPopup] = useState<string | null>(null);

  // The pop-up gets its own history entry, so the Back button closes it instead of leaving the site.
  const openPopup = (id: string) => {
    window.history.pushState({ popup: id }, "");
    setPopup(id);
  };
  const switchPopup = (id: string) => {
    window.history.replaceState({ popup: id }, "");
    setPopup(id);
  };
  const closePopup = () => window.history.back();

  useEffect(() => {
    const onPop = (e: PopStateEvent) => setPopup(e.state?.popup ?? null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // People who ask for reduced motion, or whose browser has no WebGL, start in the classic view.
  // Choosing a view with the toggle overrides this for the rest of the session.
  useEffect(() => {
    let chosen = false;
    try {
      chosen = sessionStorage.getItem("view-choice") !== null;
    } catch {}
    if (chosen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = document.createElement("canvas");
    const webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    if (reduced || !webgl) router.replace("/classic");
  }, [router]);

  // One smoothed progress value drives both the camera and the text, so they stay in sync.
  useEffect(() => {
    let raf = 0;
    let cur = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = max > 0 ? window.scrollY / max : 0;
      // Capped speed: a hard flick glides through the stations instead of skipping them.
      const step = (target - cur) * (1 - Math.exp(-6 * dt));
      const cap = (travel.on ? TRAVEL_SPEED : MAX_SPEED) * dt;
      if (travel.on && Math.abs(travel.to - cur) < 0.002) travel.on = false;
      cur += Math.max(-cap, Math.min(cap, step));
      if (Math.abs(target - cur) < 1e-5) cur = target;
      journey.p = cur;
      p.set(cur);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const stop = () => (travel.on = false);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, [p]);

  useMotionValueEvent(p, "change", (v) => {
    let i = 0;
    while (i < CHAPTERS.length - 1 && v >= CHAPTERS[i + 1].at) i++;
    setActive((prev) => (prev === i ? prev : i));
    const next = Math.round(v * 100);
    setPct((prev) => (prev === next ? prev : next));
  });

  // Soft magnets at each dwell, plus ←/→ to step station to station.
  useEffect(() => {
    document.documentElement.style.scrollSnapType = "y proximity";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector("dialog[open]")) return;
      const unit = window.innerHeight;
      const at = window.scrollY / unit;
      const next = e.key === "ArrowRight" ? STATIONS_VH.find((s) => s > at + 5) : [...STATIONS_VH].reverse().find((s) => s < at - 5);
      if (next === undefined) return;
      e.preventDefault();
      travel.on = true;
      travel.to = next / SCROLL_VH;
      window.scrollTo({ top: next * unit, behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.scrollSnapType = "";
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const bar = useTransform(p, [0, 1], [0, 1]);
  const projects = getProjects();
  const openProject = popup ? getProjectBySlug(popup) : undefined;

  return (
    <main className="relative bg-bg text-fg">
      {/* 3D world */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="fixed inset-0 z-0"
        aria-hidden="true"
      >
        <JourneyScene />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-4 pt-4 sm:px-10 sm:pt-6">
        <Link href="/" aria-label="Aniket De, home" className="glass flex min-h-11 items-center gap-2.5 rounded-full px-3.5 sm:pr-4">
          <Logo className="h-5 w-5" />
          <span className="hidden font-mono text-[0.72rem] uppercase tracking-[0.2em] sm:inline">Aniket.De</span>
        </Link>
        <div className="flex items-center gap-2">
          <ViewToggle current="journey" />
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center rounded-full bg-gold px-4 text-[0.78rem] font-medium text-[#0b0d0f]">
            Resume<span className="ml-1" aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {/* Chapter rail (desktop): click a chapter to travel there */}
      <nav aria-label="Chapters" className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 sm:left-10 lg:flex">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.n}
            type="button"
            onClick={() => {
              const max = document.documentElement.scrollHeight - window.innerHeight;
              travel.on = true;
              travel.to = Math.min(c.at + 0.012, 1);
              window.scrollTo({ top: Math.min(c.at + 0.012, 1) * max, behavior: "smooth" });
            }}
            aria-label={`Go to chapter ${c.n}: ${c.title}`}
            aria-current={i === active ? "step" : undefined}
            className="group flex min-h-8 cursor-pointer items-center gap-3"
          >
            <span className={`h-px transition-all duration-500 ${i === active ? "w-8 bg-gold" : "w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60"}`} />
            <span className={`font-mono text-[0.62rem] uppercase tracking-[0.18em] transition-colors duration-500 ${i === active ? "text-fg" : "text-dim group-hover:text-muted"}`}>
              {c.n}
            </span>
          </button>
        ))}
      </nav>

      {/* Progress */}
      <div className="fixed inset-x-5 bottom-5 z-30 flex items-center gap-4 sm:inset-x-10 sm:bottom-6">
        <span className="font-mono text-[0.62rem] tracking-[0.18em] text-dim tabular-nums">{String(pct).padStart(3, "0")}%</span>
        <div className="h-px flex-1 bg-white/10">
          <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-frost via-sky to-gold" />
        </div>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-dim">
          {CHAPTERS[active].n} / V
        </span>
      </div>

      {/* I — Prologue */}
      <Chapter p={p} range={RANGES.prologue} className="wide:items-center">
        <div className="max-w-3xl short:max-w-[52vw]">
          <div className="eyebrow mb-5 text-gold wide:mb-8 short:mb-3">A story in five chapters</div>
          <h1 className="text-[clamp(3.6rem,min(22vw,12vh),9rem)] leading-[0.82] tracking-[-0.035em] wide:text-[clamp(3.5rem,min(13vw,24vh),12rem)] short:text-[clamp(2.8rem,19vh,5rem)]">
            Aniket
            <br />
            <em className="gold-text pr-[0.06em]">De.</em>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted wide:mt-8 wide:text-lg short:mt-3 short:max-w-[42vw] short:text-sm">
            <span className="text-fg">Software engineer.</span> I build full-stack, AI and real-time systems. This is how I got here.
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-16 flex flex-col items-center gap-3 short:hidden sm:bottom-20">
          <span className="eyebrow">Scroll to begin</span>
          <span className="relative block h-10 w-px overflow-hidden bg-white/10">
            <motion.span className="absolute inset-x-0 top-0 h-4 bg-gold" animate={{ y: ["-100%", "260%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
          </span>
        </div>
      </Chapter>

      {/* II — The engineer */}
      <Chapter p={p} range={RANGES.engineer} className={`${SCRIM} wide:items-center`}>
        <div className="max-w-xl short:max-w-[50vw]">
          <Eyebrow n="II" title="The engineer" />
          <p className="mt-5 font-display text-[clamp(1.55rem,5.6vw,2.4rem)] leading-[1.1] wide:mt-8 wide:text-[clamp(1.9rem,min(3.6vw,6.4vh),3.6rem)] wide:leading-[1.08] short:mt-3 short:text-[clamp(1.1rem,6.2vh,1.9rem)]">
            I build software where product interfaces, backend systems and AI capabilities have to work{" "}
            <em className="gold-text">as one system.</em>
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 tight:hidden short:hidden wide:mt-10 wide:gap-x-8 wide:gap-y-5 wide:pt-6">
            {portfolioData.facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow mb-1 text-[0.6rem]">{f.label}</dt>
                <dd className="text-[0.8rem] leading-snug text-fg/90 wide:text-[0.92rem]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Chapter>

      {/* III — The toolkit */}
      <Chapter p={p} range={RANGES.toolkit} className={`${SCRIM} wide:items-center wide:from-bg wide:via-bg/70`}>
        <div data-toolkit-text className="max-w-lg short:max-w-[42vw]">
          <Eyebrow n="III" title="The toolkit" />
          <h2 className="mt-5 text-[clamp(2.6rem,12vw,4.4rem)] leading-[0.92] wide:mt-8 wide:text-[clamp(3rem,min(6vw,11vh),5.5rem)] short:mt-3 short:text-[clamp(2rem,14vh,3.4rem)]">
            The tools
            <br />
            <em className="frost-text">I build with.</em>
          </h2>
          <ul className="mt-6 flex flex-col border-t border-line tight:hidden max-sm:hidden short:hidden wide:mt-10">
            {portfolioData.skills.map((c) => (
              <li key={c.name} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-2 wide:grid-cols-[9rem_1fr] wide:py-2.5">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold/90">{c.name}</span>
                <span className="text-[0.8rem] text-muted wide:text-[0.85rem]">{c.skills.map((s) => s.name).join(" · ")}</span>
              </li>
            ))}
          </ul>
          {contributions && (
            <button
              type="button"
              onClick={() => openPopup("github")}
              aria-haspopup="dialog"
              className="pointer-events-auto mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 text-left text-[0.92rem] text-fg transition-colors hover:text-gold short:mt-1"
            >
              {contributions.total.toLocaleString("en-US")} GitHub contributions this past year <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </Chapter>

      {/* IV — The work */}
      {projects.map((pr, i) => (
        <Fragment key={pr.slug}>
          <ProjectBackdrop p={p} range={PROJECT_STOPS[i]} slug={pr.slug} />
          {/* Text above the card on portrait screens, beside it on landscape ones. */}
          <Chapter p={p} range={PROJECT_STOPS[i]} crisp className="flex-col gap-3 pb-12 wide:flex-row wide:items-center wide:gap-8">
            <div className="relative max-w-md shrink-0 wide:w-[40%] short:max-w-[44vw]">
              <div className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="text-gold">Chapter IV</span>
                <span className="h-px w-8 bg-line wide:w-10" />
                The work · {pr.number}/0{projects.length}
              </div>
              <h2 className="mt-3 text-[clamp(2.4rem,11vw,4rem)] leading-[0.9] wide:mt-7 wide:text-[clamp(2.8rem,min(6vw,11vh),5.6rem)] short:mt-2 short:text-[clamp(1.9rem,12vh,3rem)]">{pr.title}</h2>
              <p className="mt-3 line-clamp-2 text-[0.9rem] leading-relaxed text-fg/80 wide:mt-6 wide:line-clamp-none wide:text-[1.02rem] short:mt-2 short:line-clamp-2 short:text-[0.82rem]">{pr.subtitle ?? pr.shortDescription}</p>
              <ul className="mt-6 hidden flex-wrap gap-2 short:hidden wide:flex">
                {pr.technologies.slice(0, 5).map((t) => (
                  <li key={t} className="rounded-full border border-white/15 bg-bg/40 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-fg/75">
                    {t}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openPopup(pr.slug)}
                aria-haspopup="dialog"
                className="pointer-events-auto mt-1 inline-flex min-h-11 cursor-pointer items-center gap-3 text-[0.92rem] text-fg transition-colors hover:text-gold wide:mt-8 short:mt-1"
              >
                Read the case study <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="min-h-0 w-full min-w-0 flex-1 wide:h-full wide:pt-12 short:pt-14">
              <ProjectCard project={pr} onOpen={() => openPopup(pr.slug)} />
            </div>
          </Chapter>
        </Fragment>
      ))}

      {/* V — Your move */}
      <Chapter p={p} range={RANGES.contact} className="justify-center text-center wide:items-center">
        <div className="flex max-w-4xl flex-col items-center">
          <Eyebrow n="V" title="Your move" />
          <h2 className="mt-6 text-[clamp(2.8rem,13vw,6rem)] leading-[0.88] tracking-[-0.03em] [text-shadow:0_4px_50px_rgba(5,6,10,0.9)] wide:mt-8 wide:text-[clamp(3rem,min(8.5vw,17vh),8.5rem)] wide:leading-[0.86] short:mt-3 short:text-[clamp(2rem,15vh,4rem)]">
            Let&apos;s build
            <br />
            something <em className="gold-text">meaningful.</em>
          </h2>
          <a
            href={`mailto:${portfolioData.email}`}
            className="pointer-events-auto mt-8 break-all font-display text-[clamp(1.2rem,5.4vw,2.6rem)] text-fg wide:mt-10 wide:text-[clamp(1.5rem,min(3vw,5vh),2.6rem)] short:mt-3 short:text-xl underline decoration-white/20 underline-offset-[0.25em] transition-colors hover:text-gold"
          >
            {portfolioData.email}
          </a>
          <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-3 short:mt-3">
            {[
              ["GitHub", portfolioData.socials.github],
              ["LinkedIn", portfolioData.socials.linkedin],
              ["Instagram", portfolioData.socials.instagram],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="glass flex min-h-11 items-center rounded-full px-5 text-[0.85rem] transition-colors hover:border-gold/60 hover:text-gold">
                {label} ↗
              </a>
            ))}
          </div>
        </div>
      </Chapter>

      {/* Scroll distance for the journey */}
      <div aria-hidden="true" className="relative" style={{ height: `${PAGE_VH}vh` }}>
        {STATIONS_VH.map((s) => (
          <div key={s} className="absolute inset-x-0 h-px snap-start" style={{ top: `${s}vh` }} />
        ))}
      </div>

      {/* Accessible, text-only version of the story for screen readers */}
      <div className="sr-only">
        <p>{portfolioData.about}</p>
        <ul>
          {projects.map((pr) => (
            <li key={pr.slug}>
              <button type="button" onClick={() => openPopup(pr.slug)}>
                {pr.title}
              </button>
              : {pr.shortDescription}
            </li>
          ))}
        </ul>
      </div>

      {openProject && <CaseStudyModal project={openProject} onSelect={switchPopup} onClose={closePopup} />}
      {popup === "github" && contributions && (
        <Modal compact label="GitHub activity" contentKey="github" onClose={closePopup}>
          <div className="px-5 py-8 sm:px-10">
            <ContributionGraph data={contributions} />
          </div>
        </Modal>
      )}
    </main>
  );
}
