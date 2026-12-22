"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { ViewToggle } from "@/components/ui/ViewToggle";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const onHome = pathname === "/classic";

  const [active, setActive] = useState<string>("");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  const resumeBtn = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close the drawer when the route changes.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  // Active section (home only) and "scrolled" state for the bar background.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  // Escape closes menus and returns focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (resumeOpen) {
        setResumeOpen(false);
        resumeBtn.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [resumeOpen, menuOpen]);

  // Click outside closes the resume menu.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target as Node)) setResumeOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Mobile drawer: lock scroll, focus first link, trap Tab.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const items = () => [...(drawerRef.current?.querySelectorAll<HTMLElement>("a") ?? []), toggleRef.current!];
    items()[0]?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const list = items();
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", trap);
      root.style.overflow = prev;
    };
  }, [menuOpen]);

  const href = (id: string) => (onHome ? `#${id}` : `/classic#${id}`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary"
          className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-3"
        >
          {/* Glass bar behind the whole nav once the page moves, so text passing under it never competes with it.
              A separate layer: the layout doesn't shift, and the dropdown isn't trapped inside a filtered parent. */}
          <span
            aria-hidden="true"
            className={`liquid-glass pointer-events-none absolute -inset-1.5 -z-10 rounded-full transition-opacity duration-500 sm:-inset-2 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
          <Link
            href={onHome ? "/classic" : "/"}
            aria-label="Aniket De, home"
            className="glass flex min-h-11 items-center gap-2.5 rounded-full pl-3.5 pr-4 text-fg transition-colors duration-300 hover:text-gold"
          >
            <Logo className="h-5 w-5" />
            <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em]">Aniket.De</span>
          </Link>

          {/* Desktop links */}
          <ul className="glass hidden items-center gap-1 rounded-full p-1.5 lg:flex">
            {LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={href(l.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-[0.8rem] transition-colors duration-300 ${
                      isActive ? "text-bg" : scrolled ? "text-fg/85 hover:text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-fg"
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ViewToggle current={onHome ? "classic" : "journey"} className="hidden sm:flex" />
            <div className="relative" ref={resumeRef}>
              <button
                ref={resumeBtn}
                type="button"
                onClick={() => setResumeOpen((v) => !v)}
                aria-expanded={resumeOpen}
                aria-controls="resume-menu"
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-gold px-4 text-[0.78rem] font-medium text-[#0b0d0f] transition-colors duration-300 hover:bg-white"
              >
                Resume
                <span
                  aria-hidden="true"
                  className={`text-[0.6rem] transition-transform duration-300 ${resumeOpen ? "rotate-180" : ""}`}
                >
                  ▾
                </span>
              </button>
              <AnimatePresence>
                {resumeOpen && (
                  <motion.div
                    id="resume-menu"
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    style={{ transformOrigin: "top right" }}
                    className="glass absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl bg-surface/95 p-1.5 shadow-2xl"
                  >
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setResumeOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.8rem] text-fg transition-colors hover:bg-white/10"
                    >
                      View resume <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="/resume.pdf"
                      download="Aniket_De_Resume.pdf"
                      onClick={() => setResumeOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.8rem] text-fg transition-colors hover:bg-white/10"
                    >
                      Download resume <span aria-hidden="true">↓</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              className="glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-full lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-4 bg-fg transition-transform duration-300 ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-4 bg-fg transition-transform duration-300 ${
                    menuOpen ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-drawer"
            ref={drawerRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-bg/95 px-8 py-24 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={href(l.id)}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 py-2 font-display text-6xl leading-none text-fg"
                  >
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <ViewToggle current={onHome ? "classic" : "journey"} className="mt-10 self-start sm:hidden" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
