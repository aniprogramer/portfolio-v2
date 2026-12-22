"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Pointer-driven 3D tilt with a moving specular sheen. Children render on a flat plane;
 * use <TiltLayer depth={n}> inside for parallax layers that float above it.
 */
export function TiltCard({
  children,
  className,
  max = 9,
  sheen = true,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  sheen?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.5 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const sheenBg = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(520px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.14), transparent 45%)`,
  );
  const sheenOpacity = useMotionValue(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    sheenOpacity.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    sheenOpacity.set(0);
  };

  return (
    <div className="perspective-1200">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative will-change-transform ${className ?? ""}`}
      >
        {children}
        {sheen && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg, opacity: sheenOpacity }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light transition-opacity duration-300"
          />
        )}
      </motion.div>
    </div>
  );
}

/** A child that floats `depth` px above the card plane in 3D space. */
export function TiltLayer({
  children,
  depth = 30,
  className,
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  return (
    <div style={{ transform: `translateZ(${depth}px)` }} className={className}>
      {children}
    </div>
  );
}
