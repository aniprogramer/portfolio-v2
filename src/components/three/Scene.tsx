"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "./scrollState";

const GOLD = "#f9e8a2";
const FROST = "#94b4c1";
const SKY = "#b4e1eb";

/** Soft round sprite so particles are discs rather than hard squares. */
function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Small seeded PRNG so the particle layout is pure and identical on every render. */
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

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null!);
  const { positions, map } = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const rand = mulberry32(1337);
    for (let i = 0; i < count; i++) {
      // Uniform direction, radius biased outward so the centre stays clear for the core.
      const u = rand() * 2 - 1;
      const a = rand() * Math.PI * 2;
      const r = 3.6 + Math.pow(rand(), 0.7) * 7;
      const s = Math.sqrt(1 - u * u);
      arr[i * 3] = r * s * Math.cos(a);
      arr[i * 3 + 1] = r * u * 0.8;
      arr[i * 3 + 2] = r * s * Math.sin(a) - 2;
    }
    return { positions: arr, map: makeDotTexture() };
  }, [count]);

  useEffect(() => () => map.dispose(), [map]);

  useFrame((_, dt) => {
    if (!reduced && ref.current) {
      ref.current.rotation.y += dt * 0.02;
      ref.current.rotation.x += dt * 0.004;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={map}
        color={FROST}
        size={0.09}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Core({ reduced }: { reduced: boolean }) {
  const root = useRef<THREE.Group>(null!);
  const spin = useRef<THREE.Group>(null!);
  const shell = useRef<THREE.Group>(null!);
  const ringA = useRef<THREE.Group>(null!);
  const ringB = useRef<THREE.Group>(null!);
  const satellite = useRef<THREE.Mesh>(null!);
  const nodesRef = useRef<THREE.InstancedMesh>(null!);

  const { wire, nodePoints } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2.0, 2);
    const wire = new THREE.WireframeGeometry(geo);
    const pos = geo.attributes.position;
    const seen = new Map<string, THREE.Vector3>();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const key = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
      if (!seen.has(key)) seen.set(key, v);
    }
    geo.dispose();
    return { wire, nodePoints: [...seen.values()] };
  }, []);

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    nodePoints.forEach((p, i) => {
      const accent = i % 9 === 0;
      m.makeScale(accent ? 1.9 : 1, accent ? 1.9 : 1, accent ? 1.9 : 1).setPosition(p);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c.set(accent ? GOLD : SKY));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodePoints]);

  useEffect(() => () => wire.dispose(), [wire]);

  const target = useMemo(() => new THREE.Vector3(), []);
  // What the visitor's mouse or finger is doing. Read from the window, because the canvas sits behind the
  // page and never receives events itself. x and y are -1..1 across the screen; spin is a flick that decays.
  const input = useRef({ x: 0, y: 0, spin: 0, angle: 0, lastX: null as number | null });

  useEffect(() => {
    if (reduced) return;
    const s = input.current;
    const point = (cx: number, cy: number, dragging: boolean) => {
      s.x = (cx / window.innerWidth) * 2 - 1;
      s.y = 1 - (cy / window.innerHeight) * 2;
      // Dragging sideways throws the globe round.
      if (dragging && s.lastX !== null) s.spin = THREE.MathUtils.clamp(s.spin + (cx - s.lastX) * 0.03, -9, 9);
      s.lastX = cx;
    };
    const mouse = (e: PointerEvent) => e.pointerType === "mouse" && point(e.clientX, e.clientY, (e.buttons & 1) === 1);
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") s.spin += e.clientX < window.innerWidth / 2 ? -2 : 2;
    };
    // Touch events, not pointer events: those are cancelled as soon as the page starts scrolling.
    const touchStart = (e: TouchEvent) => {
      s.lastX = null;
      point(e.touches[0].clientX, e.touches[0].clientY, false);
      s.spin += s.x < 0 ? -2.5 : 2.5;
    };
    const touchMove = (e: TouchEvent) => point(e.touches[0].clientX, e.touches[0].clientY, true);
    const release = () => {
      s.x = s.y = 0;
      s.lastX = null;
    };

    const opts = { passive: true } as const;
    window.addEventListener("pointermove", mouse, opts);
    window.addEventListener("pointerdown", down, opts);
    window.addEventListener("touchstart", touchStart, opts);
    window.addEventListener("touchmove", touchMove, opts);
    window.addEventListener("touchend", release, opts);
    window.addEventListener("touchcancel", release, opts);
    document.documentElement.addEventListener("mouseleave", release);
    return () => {
      window.removeEventListener("pointermove", mouse);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
      document.documentElement.removeEventListener("mouseleave", release);
    };
  }, [reduced]);

  useFrame((state, dt) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const mobile = state.size.width < 768;
    const { y, vh, end, slot, hero } = scrollState;
    // World units visible at the object's depth, used to size it to the phone's screen.
    const viewH = 2 * 8.5 * Math.tan(THREE.MathUtils.degToRad(19));
    const viewW = viewH * (state.size.width / state.size.height);

    // Where the object sits, as a function of scroll: hero -> tucked aside -> returns for the closing section.
    const hp = THREE.MathUtils.smoothstep(Math.min(y / vh, 1.2), 0, 1);
    const heroX = mobile ? 0 : 2.5;
    const heroY = !mobile ? 0.05 : hero ? (0.5 - hero.centre) * viewH : 1.5;
    const heroS = !mobile ? 1 : Math.min(0.44, viewW * 0.155, hero ? (hero.height * viewH) / 4.5 : 1);
    const midX = mobile ? 0 : -4.2;
    const midY = mobile ? -0.2 : -0.5;
    const midS = mobile ? 0.36 : 0.6;
    // On phones the closing globe follows its own space above the contact heading, so it never sits behind text.
    const endY = !mobile ? 0.1 : slot ? (0.5 - slot.centre) * viewH : viewH;
    const endS = !mobile ? 1.1 : slot ? Math.min(viewW * 0.15, (slot.height * viewH) / 5) : 0.4;
    const e = THREE.MathUtils.smoothstep(end, 0, 1);

    // It never sits still: a slow wander, plus a lean towards the cursor or finger.
    const px = input.current.x;
    const py = input.current.y;
    const driftX = reduced ? 0 : Math.sin(t * 0.55) * (mobile ? 0.14 : 0.3) + px * (mobile ? 0.28 : 0.55);
    const driftY = reduced ? 0 : Math.sin(t * 0.85) * (mobile ? 0.07 : 0.16) + py * (mobile ? 0.1 : 0.3);

    target.set(
      THREE.MathUtils.lerp(THREE.MathUtils.lerp(heroX, midX, hp), 0, e) + driftX,
      THREE.MathUtils.lerp(THREE.MathUtils.lerp(heroY, midY, hp), endY, e) + driftY,
      0,
    );
    const scale = THREE.MathUtils.lerp(THREE.MathUtils.lerp(heroS, midS, hp), endS, e);

    const k = 3.5;
    root.current.position.x = THREE.MathUtils.damp(root.current.position.x, target.x, k, dt);
    // Stick closely to the scrolling space on phones.
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, target.y, mobile && e > 0.5 ? 14 : k, dt);
    const s = THREE.MathUtils.damp(root.current.scale.x, scale, k, dt);
    root.current.scale.setScalar(s);

    // Spin follows time, scroll, the cursor or finger, and any flick still winding down.
    input.current.angle += input.current.spin * Math.min(dt, 0.05);
    input.current.spin *= Math.exp(-1.8 * dt);
    spin.current.rotation.y = THREE.MathUtils.damp(
      spin.current.rotation.y,
      t * 0.14 + y * 0.0011 + px * 0.9 + input.current.angle,
      4,
      dt,
    );
    spin.current.rotation.x = THREE.MathUtils.damp(
      spin.current.rotation.x,
      Math.sin(t * 0.25) * 0.12 - py * 0.5 + y * 0.0003,
      4,
      dt,
    );
    shell.current.rotation.y = -t * 0.07;
    shell.current.rotation.z = t * 0.03;
    ringA.current.rotation.z = t * 0.22;
    ringB.current.rotation.z = -t * 0.14;
    satellite.current.position.set(Math.cos(t * 0.9) * 2.75, Math.sin(t * 0.9) * 2.75, 0);
  });

  return (
    <group ref={root}>
      <group ref={spin}>
        {/* Liquid-metal core */}
        <mesh>
          <icosahedronGeometry args={[1.28, 24]} />
          <MeshDistortMaterial
            color="#0b1322"
            metalness={1}
            roughness={0.14}
            distort={0.3}
            speed={1.3}
            envMapIntensity={1.5}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Geodesic network shell: edges + nodes */}
        <group ref={shell}>
          <lineSegments geometry={wire}>
            <lineBasicMaterial color={FROST} transparent opacity={0.22} />
          </lineSegments>
          <instancedMesh ref={nodesRef} args={[undefined, undefined, nodePoints.length]}>
            <sphereGeometry args={[0.034, 10, 10]} />
            <meshBasicMaterial toneMapped={false} />
          </instancedMesh>
        </group>

        {/* Orbit rings */}
        <group rotation={[Math.PI / 2.35, 0.25, 0]}>
          <group ref={ringA}>
            <mesh>
              <torusGeometry args={[2.75, 0.008, 12, 240]} />
              <meshBasicMaterial color={GOLD} transparent opacity={0.65} toneMapped={false} />
            </mesh>
            <mesh ref={satellite}>
              <sphereGeometry args={[0.07, 20, 20]} />
              <meshBasicMaterial color={GOLD} toneMapped={false} />
            </mesh>
          </group>
        </group>
        <group rotation={[Math.PI / 1.85, -0.5, 0.4]}>
          <group ref={ringB}>
            <mesh>
              <torusGeometry args={[3.25, 0.006, 12, 260]} />
              <meshBasicMaterial color={SKY} transparent opacity={0.28} toneMapped={false} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function Scene({ reduced }: { reduced: boolean }) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      camera={{ position: [0, 0, 8.5], fov: 38 }}
      dpr={[1, mobile ? 1.5 : 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.25} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[14, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[10, 4, 1]} color={FROST} />
        <Lightformer form="rect" intensity={3.6} position={[6, -1, 3]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color={GOLD} />
        <Lightformer form="ring" intensity={2} position={[0, -4, 4]} scale={6} color={SKY} />
      </Environment>
      <Core reduced={reduced} />
      <Particles count={mobile ? 220 : 520} reduced={reduced} />
    </Canvas>
  );
}
