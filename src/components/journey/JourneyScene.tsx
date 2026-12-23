"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are mutated per frame by design */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial, PerformanceMonitor, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { portfolioData } from "@/data/portfolio";
import { journey } from "./progress";
import { STACK_ASPECT, PORTAL, PORTRAIT, STACK, buildKeys, type V3 } from "./keys";

const GOLD = "#f9e8a2";
const FROST = "#94b4c1";
const SKY = "#b4e1eb";
const BG = "#05060a";
const SERIF = '"Instrument Serif", serif';

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toTexture(canvas: HTMLCanvasElement) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ---------------------------------------------------------------- camera rig */

function Rig() {
  const size = useThree((st) => st.size);
  const stacked = size.width / size.height < STACK_ASPECT;
  const { keys, pos, look } = useMemo(() => {
    const k = buildKeys(stacked, size.width / size.height);
    return {
      keys: k,
      pos: new THREE.CatmullRomCurve3(k.map((x) => new THREE.Vector3(...x.pos)), false, "centripetal"),
      look: new THREE.CatmullRomCurve3(k.map((x) => new THREE.Vector3(...x.look)), false, "centripetal"),
    };
  }, [stacked, size.width, size.height]);
  const v = useMemo(() => new THREE.Vector3(), []);
  const l = useMemo(() => new THREE.Vector3(), []);
  const sway = useRef({ x: 0, y: 0 });

  // Portrait screens: widen the field of view so the objects fit, and push the scene into the
  // lower part of the screen, leaving the top for the text.
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  useEffect(() => {
    journey.stacked = stacked;
    if (stacked) {
      const aspect = size.width / size.height;
      const fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(26)) / aspect)), 50, 66);
      camera.fov = fov;
      camera.setViewOffset(size.width, size.height, 0, -size.height * (size.height < 760 ? 0.24 : 0.2), size.width, size.height);
    } else {
      camera.fov = 45;
      camera.clearViewOffset();
    }
    camera.updateProjectionMatrix();
  }, [stacked, size.width, size.height, camera]);

  useFrame((state, dt) => {
    const p = THREE.MathUtils.clamp(journey.p, 0, 1);
    let i = 0;
    while (i < keys.length - 2 && p >= keys[i + 1].p) i++;
    const t = THREE.MathUtils.clamp((p - keys[i].p) / (keys[i + 1].p - keys[i].p), 0, 1);
    const e = t * t * t * (t * (t * 6 - 15) + 10); // smootherstep: ease out of and into each station
    const u = (i + e) / (keys.length - 1);
    pos.getPoint(u, v);
    look.getPoint(u, l);

    sway.current.x = THREE.MathUtils.damp(sway.current.x, state.pointer.x, 2.5, dt);
    sway.current.y = THREE.MathUtils.damp(sway.current.y, state.pointer.y, 2.5, dt);
    v.x += sway.current.x * (stacked ? 0.18 : 0.35);
    v.y += sway.current.y * 0.2;
    state.camera.position.copy(v);
    state.camera.lookAt(l);
  });
  return null;
}

/** Shrinks big set pieces on portrait screens so they fit the narrow view. */
function useStackScale(ref: React.RefObject<THREE.Object3D>, k: number) {
  useFrame((_, dt) => {
    const target = journey.stacked ? k : 1;
    const cur = ref.current.scale.x;
    ref.current.scale.setScalar(THREE.MathUtils.damp(cur, target, 6, dt));
  });
}

/* ---------------------------------------------------------------- environment */

function Stars({ count }: { count: number }) {
  const positions = useMemo(() => {
    const rand = mulberry32(7);
    const n = count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (rand() - 0.5) * 60;
      arr[i * 3 + 1] = (rand() - 0.5) * 36;
      arr[i * 3 + 2] = 20 - rand() * 190;
    }
    return arr;
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={FROST} size={0.05} sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}

/** A faint gold thread under the camera path: the "story line". */
function PathThread() {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      buildKeys(false).map((k) => new THREE.Vector3(k.pos[0], k.pos[1] - 1.7, k.pos[2])),
      false,
      "centripetal",
    );
    return new THREE.BufferGeometry().setFromPoints(curve.getPoints(600));
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <line>
      <primitive object={geo} attach="geometry" />
      <lineBasicMaterial color={GOLD} transparent opacity={0.35} />
    </line>
  );
}

/* ---------------------------------------------------------------- chapter I: core */

function Core() {
  const scale = useRef<THREE.Group>(null!);
  const spin = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Group>(null!);
  const wire = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(2, 2);
    const w = new THREE.WireframeGeometry(g);
    g.dispose();
    return w;
  }, []);
  useEffect(() => () => wire.dispose(), [wire]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    spin.current.rotation.y = t * 0.15;
    spin.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    ring.current.rotation.z = t * 0.3;
  });
  useStackScale(scale, 0.62);
  return (
    <group ref={scale} position={[1.2, 0, 0]}>
    <group ref={spin}>
      <mesh>
        <icosahedronGeometry args={[1.25, 20]} />
        <MeshDistortMaterial color="#0b1322" metalness={1} roughness={0.14} distort={0.3} speed={1.3} envMapIntensity={1.5} />
      </mesh>
      <lineSegments geometry={wire}>
        <lineBasicMaterial color={FROST} transparent opacity={0.28} />
      </lineSegments>
      <group rotation={[Math.PI / 2.4, 0.3, 0]}>
        <group ref={ring}>
          <mesh>
            <torusGeometry args={[2.8, 0.009, 10, 200]} />
            <meshBasicMaterial color={GOLD} toneMapped={false} />
          </mesh>
          <mesh position={[2.8, 0, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color={GOLD} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
    </group>
  );
}

/* ---------------------------------------------------------------- chapter II: portrait */

function Portrait() {
  const tex = useTexture("/images/profile.jpg");
  const rings = useRef<THREE.Group>(null!);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    // Crop the landscape photo to the 4:5 frame, keeping the face centred.
    tex.repeat.set(0.64, 1);
    tex.offset.set(0.18, 0);
  }, [tex]);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.36, 4.16)), []);
  useFrame((s) => {
    rings.current.rotation.z = s.clock.elapsedTime * 0.12;
  });
  const [x, y, z] = PORTRAIT;
  return (
    <group position={[x, y, z]} rotation={[0, -0.54, 0]}>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[3.36, 4.16]} />
        <meshBasicMaterial color="#0e1118" />
      </mesh>
      <mesh>
        <planeGeometry args={[3.2, 4]} />
        <meshBasicMaterial map={tex} color="#b3c3d2" toneMapped={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={GOLD} transparent opacity={0.6} />
      </lineSegments>
      <group ref={rings} position={[0, 0, -0.4]}>
        <mesh rotation={[0.25, 0.2, 0]}>
          <torusGeometry args={[3.1, 0.006, 8, 220]} />
          <meshBasicMaterial color={SKY} transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[-0.3, -0.25, 0]}>
          <torusGeometry args={[3.5, 0.005, 8, 220]} />
          <meshBasicMaterial color={GOLD} transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- chapter III: constellation */

function wordSprite(word: string, color: string) {
  const fs = 84;
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d")!;
  ctx.font = `400 ${fs}px ${SERIF}`;
  const w = Math.ceil(ctx.measureText(word).width) + 50;
  c.width = w;
  c.height = 128;
  ctx.font = `400 ${fs}px ${SERIF}`;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(word, w / 2, 66);
  return { tex: toTexture(c), aspect: w / 128 };
}

function Constellation() {
  const outer = useRef<THREE.Group>(null!);
  const group = useRef<THREE.Group>(null!);
  const { items, lines } = useMemo(() => {
    const cats = portfolioData.skills;
    const words = cats.flatMap((cat, ci) =>
      cat.skills.map((s) => ({ name: s.name, color: ci === cats.length - 1 ? GOLD : ci % 2 ? SKY : "#eceef4" })),
    );
    const n = words.length;
    const R = 4.2;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = words.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      return new THREE.Vector3(Math.cos(th) * r * R, y * R * 0.8, Math.sin(th) * r * R);
    });
    const seg: number[] = [];
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++)
        if (pts[i].distanceTo(pts[j]) < 2.3) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return {
      items: words.map((w, i) => ({ ...w, ...wordSprite(w.name, w.color), pos: pts[i] })),
      lines: lineGeo,
    };
  }, []);
  useEffect(
    () => () => {
      items.forEach((it) => it.tex.dispose());
      lines.dispose();
    },
    [items, lines],
  );
  const alpha = useRef<number[]>([]);
  const mats = useRef<{ sprite: THREE.SpriteMaterial; dot: THREE.MeshBasicMaterial }[]>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const center = useMemo(() => new THREE.Vector3(), []);
  useFrame((s, dt) => {
    group.current.rotation.y += dt * 0.07;
    // Words never sit under the chapter text: fade any word whose screen position falls inside it,
    // and let the far side of the sphere recede so the near side stays readable.
    // Union of the block's children: the block itself stretches to full height on portrait screens.
    let text: { left: number; right: number; top: number; bottom: number } | undefined;
    for (const c of document.querySelector("[data-toolkit-text]")?.children ?? []) {
      const r = c.getBoundingClientRect();
      if (!r.height) continue;
      text = text
        ? { left: Math.min(text.left, r.left), right: Math.max(text.right, r.right), top: Math.min(text.top, r.top), bottom: Math.max(text.bottom, r.bottom) }
        : r;
    }
    const { width, height } = s.size;
    const cam = s.camera as THREE.PerspectiveCamera;
    group.current.updateWorldMatrix(true, false);
    const cd = cam.position.distanceTo(group.current.getWorldPosition(center));
    const unitPx = height / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2));
    const R = 4.2 * outer.current.scale.x;
    items.forEach((it, i) => {
      tmp.copy(it.pos).applyMatrix4(group.current.matrixWorld);
      const d = tmp.distanceTo(cam.position);
      tmp.project(cam);
      const x = ((tmp.x + 1) / 2) * width;
      const y = ((1 - tmp.y) / 2) * height;
      const half = (0.25 * it.aspect * unitPx) / d;
      let target = 1 - 0.7 * THREE.MathUtils.clamp((d - (cd - R)) / (2 * R), 0, 1);
      if (text && x + half > text.left - 24 && x - half < text.right + 24 && y > text.top - 40 && y < text.bottom + 40) target = 0.04;
      const a = (alpha.current[i] = THREE.MathUtils.damp(alpha.current[i] ?? target, target, 8, dt));
      const m = mats.current[i];
      if (m) m.sprite.opacity = m.dot.opacity = a;
    });
  });
  useStackScale(outer, 0.6);
  return (
    <group ref={outer} position={[STACK[0] - 1.2, STACK[1], STACK[2]]}>
    <group ref={group}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={FROST} transparent opacity={0.18} />
      </lineSegments>
      {items.map((it, i) => (
        <group key={it.name} position={it.pos}>
          <sprite scale={[0.5 * it.aspect, 0.5, 1]} position={[0, 0.32, 0]}>
            <spriteMaterial ref={(m) => { (mats.current[i] ??= {} as never).sprite = m!; }} map={it.tex} transparent depthWrite={false} />
          </sprite>
          <mesh>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial ref={(m) => { (mats.current[i] ??= {} as never).dot = m!; }} color={it.color} toneMapped={false} transparent />
          </mesh>
        </group>
      ))}
    </group>
    </group>
  );
}

/* ---------------------------------------------------------------- chapter V: portal */

function Portal() {
  const g = useRef<THREE.Group>(null!);
  const scale = useRef<THREE.Group>(null!);
  const glow = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d")!;
    const grd = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(249,232,162,0.55)");
    grd.addColorStop(0.5, "rgba(148,180,193,0.18)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 256, 256);
    return toTexture(c);
  }, []);
  useEffect(() => () => glow.dispose(), [glow]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    g.current.children.forEach((child, i) => {
      if (i < 3) child.rotation.z = t * (0.15 + i * 0.08) * (i % 2 ? -1 : 1);
    });
  });
  useStackScale(scale, 0.55);
  return (
    <group ref={scale} position={PORTAL as V3}>
    <group ref={g}>
      <mesh rotation={[0.15, 0.1, 0]}>
        <torusGeometry args={[3.2, 0.02, 12, 240]} />
        <meshBasicMaterial color={GOLD} toneMapped={false} />
      </mesh>
      <mesh rotation={[-0.25, 0.2, 0]}>
        <torusGeometry args={[3.7, 0.008, 10, 240]} />
        <meshBasicMaterial color={SKY} transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.35, -0.3, 0]}>
        <torusGeometry args={[4.3, 0.006, 10, 240]} />
        <meshBasicMaterial color={FROST} transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, 0, -0.5]}>
        <planeGeometry args={[11, 11]} />
        <meshBasicMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
    </group>
  );
}

/* ---------------------------------------------------------------- root */

export default function JourneyScene() {
  // Canvas text uses Instrument Serif, so wait until the webfont is ready.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    document.fonts
      .load(`400 64px ${SERIF}`)
      .catch(() => undefined)
      .then(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  // Phones and tablets get a lighter scene; PerformanceMonitor lowers the pixel ratio further if frames drop.
  const small = typeof window !== "undefined" && Math.min(window.innerWidth, window.innerHeight) < 720;
  const [dpr, setDpr] = useState(small ? 1.25 : 1.5);

  return (
    <Canvas
      camera={{ position: [0, 0, 9.5], fov: 45, near: 0.1, far: 120 }}
      dpr={dpr}
      gl={{ antialias: !small, powerPreference: "high-performance" }}
    >
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(1, d - 0.25))} />
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 7, 34]} />
      <ambientLight intensity={0.3} />
      <Environment resolution={small ? 128 : 256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[14, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[10, 4, 1]} color={FROST} />
        <Lightformer form="rect" intensity={3.5} position={[6, -1, 3]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color={GOLD} />
      </Environment>

      <Rig />
      <Stars count={small ? 1100 : 2400} />
      <PathThread />
      <Core />
      {fontsReady && (
        <Suspense fallback={null}>
          <Portrait />
          <Constellation />
          <Portal />
        </Suspense>
      )}
    </Canvas>
  );
}
