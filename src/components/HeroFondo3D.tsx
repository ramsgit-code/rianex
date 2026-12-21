"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor, PointMaterial, Points } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Color, type BufferAttribute, type Group, type Points as ThreePoints } from "three";

// Fondo de la portada desde el 21-dic-2026: una malla de puntos que ondula
// despacio detrás del titular, con unos pocos puntos amarillos que brillan
// (bloom). Va en negro y el lienzo se mezcla con `screen`, así el negro
// desaparece sobre el grafito y solo suman los puntos. Solo escritorio y sin
// movimiento reducido: lo decide Hero.tsx antes de cargar este módulo.

const PAPER = new Color("#ECEDEA");
const ACCENT = new Color("#FFC20E");

const COLS = 96;
const ROWS = 40;
const COUNT = COLS * ROWS;
const X_SPAN = 15;
const Z_NEAR = 2.5;
const Z_FAR = -9;
const ACCENT_SHARE = 0.022;

function wave(x: number, z: number, t: number) {
  return (
    Math.sin(x * 0.55 + t * 0.45) * Math.cos(z * 0.45 + t * 0.3) * 0.38 +
    Math.sin((x + z) * 1.05 + t * 0.7) * 0.12
  );
}

function Malla() {
  const malla = useRef<ThreePoints>(null);
  const luces = useRef<ThreePoints>(null);

  const data = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const accentIdx: number[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const x = (c / (COLS - 1) - 0.5) * X_SPAN;
        const z = Z_FAR + (r / (ROWS - 1)) * (Z_NEAR - Z_FAR);
        positions[i * 3] = x;
        positions[i * 3 + 1] = wave(x, z, 0);
        positions[i * 3 + 2] = z;
        // los de atrás se apagan, como niebla, y las filas más cercanas
        // también, para que no haya puntos gordos detrás del texto
        const d = r / (ROWS - 1);
        const far = 0.12 + 0.88 * Math.pow(d, 1.4);
        const near = 1 - 0.75 * Math.min(1, Math.max(0, (d - 0.7) / 0.3));
        const k = 0.3 * far * near;
        colors[i * 3] = PAPER.r * k;
        colors[i * 3 + 1] = PAPER.g * k;
        colors[i * 3 + 2] = PAPER.b * k;
        if (Math.random() < ACCENT_SHARE && d > 0.25 && d < 0.8) accentIdx.push(i);
      }
    }
    // los amarillos van en su propia capa, más grandes, sobre un punto de la malla
    const n = accentIdx.length;
    const accentPos = new Float32Array(n * 3);
    const accentCol = new Float32Array(n * 3);
    const phase = new Float32Array(n);
    accentIdx.forEach((i, j) => {
      accentPos.set(positions.subarray(i * 3, i * 3 + 3), j * 3);
      phase[j] = Math.random() * Math.PI * 2;
    });
    return { positions, colors, accentIdx, accentPos, accentCol, phase };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { positions, accentIdx, accentPos, accentCol, phase } = data;
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 1] = wave(positions[i * 3], positions[i * 3 + 2], t);
    }
    // laten por encima de 1 (HDR): solo ellos pasan el umbral del bloom
    for (let j = 0; j < accentIdx.length; j++) {
      accentPos[j * 3 + 1] = positions[accentIdx[j] * 3 + 1];
      const k = 1.2 + 2.2 * (0.5 + 0.5 * Math.sin(t * 1.1 + phase[j]));
      accentCol[j * 3] = ACCENT.r * k;
      accentCol[j * 3 + 1] = ACCENT.g * k;
      accentCol[j * 3 + 2] = ACCENT.b * k;
    }
    const g1 = malla.current?.geometry;
    if (g1) (g1.attributes.position as BufferAttribute).needsUpdate = true;
    const g2 = luces.current?.geometry;
    if (g2) {
      (g2.attributes.position as BufferAttribute).needsUpdate = true;
      (g2.attributes.color as BufferAttribute).needsUpdate = true;
    }
  });

  return (
    <>
      <Points ref={malla} positions={data.positions} colors={data.colors} limit={COUNT}>
        <PointMaterial vertexColors transparent size={0.06} sizeAttenuation depthWrite={false} toneMapped={false} />
      </Points>
      <Points ref={luces} positions={data.accentPos} colors={data.accentCol} limit={data.accentIdx.length}>
        <PointMaterial vertexColors transparent size={0.13} sizeAttenuation depthWrite={false} toneMapped={false} />
      </Points>
    </>
  );
}

// Inclinación suave hacia el cursor.
function Inclinar({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    g.rotation.x += (mouse.current.y * 0.06 - g.rotation.x) * 0.03;
    g.rotation.y += (mouse.current.x * 0.12 - g.rotation.y) * 0.03;
  });

  return <group ref={ref}>{children}</group>;
}

export function HeroFondo3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [low, setLow] = useState(false);

  // fuera de pantalla no se pinta
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(100vh,860px)] mix-blend-screen transition-opacity duration-[1600ms] ease-out [mask-image:radial-gradient(ellipse_55%_75%_at_82%_46%,black_20%,transparent_80%)]"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={low ? 1 : [1, 1.5]}
        camera={{ position: [1.2, 2.1, 6.2], fov: 42 }}
        gl={{ antialias: false, alpha: false, powerPreference: "low-power" }}
        onCreated={({ camera }) => {
          camera.lookAt(1.2, -0.4, -1.5);
          requestAnimationFrame(() => setReady(true));
        }}
      >
        <color attach="background" args={["#000000"]} />
        <PerformanceMonitor onDecline={() => setLow(true)} flipflops={3} onFallback={() => setLow(true)} />
        <group position={[3.4, -0.2, 0]}>
          <Inclinar>
            <Malla />
          </Inclinar>
        </group>
        {!low && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.25} intensity={1.4} radius={0.75} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
