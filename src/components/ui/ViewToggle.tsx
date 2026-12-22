"use client";

import Link from "next/link";

const VIEWS = [
  { id: "journey", label: "Journey", href: "/" },
  { id: "classic", label: "Classic", href: "/classic" },
] as const;

export type View = (typeof VIEWS)[number]["id"];

/** Segmented switch between the 3D journey and the classic scrolling page. */
export function ViewToggle({ current, className = "" }: { current: View; className?: string }) {
  return (
    <div role="group" aria-label="Choose view" className={`glass flex rounded-full bg-bg/70 p-1 ${className}`}>
      {VIEWS.map((v) => {
        const on = v.id === current;
        return (
          <Link
            key={v.id}
            href={v.href}
            aria-current={on ? "page" : undefined}
            onClick={() => {
              // An explicit choice stops the reduced-motion auto-redirect from overriding it.
              try {
                sessionStorage.setItem("view-choice", v.id);
              } catch {}
            }}
            className={`flex min-h-9 items-center rounded-full px-3.5 text-[0.74rem] transition-colors duration-300 ${
              on ? "bg-fg font-medium text-bg" : "text-muted hover:text-fg"
            }`}
          >
            {v.label}
          </Link>
        );
      })}
    </div>
  );
}
