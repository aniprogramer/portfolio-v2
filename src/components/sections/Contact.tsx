"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, MaskLine } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

const socials = [
  { label: "GitHub", href: portfolioData.socials.github },
  { label: "LinkedIn", href: portfolioData.socials.linkedin },
  { label: "Instagram", href: portfolioData.socials.instagram },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be unavailable; the mailto link still works.
    }
  };

  return (
    <section id="contact" className="relative flex min-h-[100svh] flex-col justify-between px-5 pt-20 sm:px-8 md:pt-40 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center gap-14 pb-20 max-md:gap-9 max-md:pb-10">
        {/* Phones: room for the 3D globe (see three/Scene) so it isn't behind the text. */}
        <div data-globe-slot aria-hidden="true" className="-mb-4 h-[30svh] md:hidden" />

        <Reveal>
          <div className="eyebrow flex items-center gap-4">
            <span className="text-gold">05</span>
            <span className="h-px w-10 bg-line" />
            Contact
          </div>
        </Reveal>

        <h2 className="text-[clamp(3.2rem,11.5vw,11.5rem)] leading-[0.86] tracking-[-0.035em] text-fg [text-shadow:0_2px_40px_rgba(5,6,10,0.8)]">
          <MaskLine>Let&apos;s build</MaskLine>
          <MaskLine delay={0.08}>something</MaskLine>
          <MaskLine delay={0.16}>
            <em className="gold-text pr-[0.05em]">meaningful.</em>
          </MaskLine>
        </h2>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <span className="eyebrow">Write to me</span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolioData.email}`}
                className="break-all font-display text-[clamp(1.6rem,3.6vw,3.2rem)] leading-none text-fg underline decoration-line decoration-1 underline-offset-[0.25em] transition-colors hover:text-gold hover:decoration-gold"
              >
                {portfolioData.email}
              </a>
              <button
                type="button"
                onClick={copy}
                aria-live="polite"
                className="glass min-h-11 cursor-pointer rounded-full px-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted transition-colors hover:border-gold/60 hover:text-gold"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <Magnetic key={s.label} strength={0.2}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex min-h-12 items-center gap-2 rounded-full px-5 text-[0.88rem] text-fg transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {s.label}
                  <span aria-hidden="true" className="text-xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </Magnetic>
            ))}
            <Magnetic strength={0.2}>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-2 rounded-full bg-gold px-5 text-[0.88rem] font-medium text-[#0b0d0f] transition-colors hover:bg-white"
              >
                Resume
                <span aria-hidden="true" className="text-xs">
                  ↗
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>

      <footer className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 border-t border-line py-6 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-dim sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Aniket De · {portfolioData.location}</span>
        <span className="text-gold/80">{portfolioData.status}</span>
      </footer>
    </section>
  );
}
