"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { scrollState } from "./scrollState";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fixed full-screen 3D layer behind the page. It fades as you scroll and comes back for the closing section. */
export function SceneBackdrop() {
  const wrap = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ ok: boolean; reduced: boolean }>({ ok: false, reduced: false });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Defer so the first paint (hero text) is never blocked by WebGL setup.
    const id = window.setTimeout(() => setState({ ok: webglAvailable(), reduced }), 80);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      scrollState.y = y;
      scrollState.vh = vh;
      // Position of the first hero line as if the page were at the top.
      const floor = document.querySelector("[data-globe-floor]")?.getBoundingClientRect().top;
      const top = 64; // height taken by the top bar
      scrollState.hero =
        floor === undefined ? null : { centre: (top + floor + y) / 2 / vh, height: Math.max(floor + y - top, 0) / vh };
      const slot = document.querySelector("[data-globe-slot]")?.getBoundingClientRect();
      scrollState.slot = slot?.height ? { centre: (slot.top + slot.height / 2) / vh, height: slot.height / vh } : null;
      const endStart = docH - vh * 2.3;
      scrollState.end = Math.min(Math.max((y - endStart) / (vh * 1.2), 0), 1);

      const away = Math.min(Math.max(y / (vh * 0.95), 0), 1);
      const base = 1 - away * 0.78; // 1 -> 0.22
      const opacity = Math.max(base, 0.22 + scrollState.end * 0.78);
      if (wrap.current) wrap.current.style.opacity = String(opacity);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    // Measure again once web fonts have settled the layout.
    document.fonts?.ready.then(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      {state.ok && <Scene reduced={state.reduced} />}
      {/* Vignette keeps text readable and lets the object sink into the page. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(5,6,10,0.55)_0%,rgba(5,6,10,0)_55%),radial-gradient(ellipse_at_50%_120%,rgba(5,6,10,0.9)_0%,rgba(5,6,10,0)_60%)]" />
    </div>
  );
}
