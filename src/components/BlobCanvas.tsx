"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import ThreeBlob from "./ThreeBlob";

export interface BlobCanvasProps {
  variant?: "hero" | "about" | "cta";
  isMobile?: boolean;
}

const baseConfigs = {
  hero: {
    position: [0.5, 0, 0] as [number, number, number],
    scale: 1,
    color1: "#7C3AED",
    color2: "#9333EA",
    speed: 0.8,
    distort: 0.45,
    floatSpeed: 1.5,
  },
  about: {
    position: [0, 0, 0] as [number, number, number],
    scale: 1.1,
    color1: "#9333EA",
    color2: "#EC4899",
    speed: 0.6,
    distort: 0.3,
    floatSpeed: 1.2,
  },
  cta: {
    position: [0, 0, 0] as [number, number, number],
    scale: 1.8,
    color1: "#7C3AED",
    color2: "#EC4899",
    speed: 0.5,
    distort: 0.5,
    floatSpeed: 1.0,
  },
} as const;

function Scene({ variant = "hero", isMobile = false }: BlobCanvasProps) {
  const base = baseConfigs[variant];
  // On mobile: shrink scale, reduce distortion, slow down float
  const cfg = isMobile
    ? {
        ...base,
        scale: base.scale * 0.75,
        speed: base.speed * 0.6,
        distort: base.distort * 0.55,
        floatSpeed: base.floatSpeed * 0.7,
      }
    : base;

  return (
    <>
      <ambientLight intensity={isMobile ? 0.6 : 0.4} />
      <pointLight
        position={[10, 10, 10]}
        color="#7C3AED"
        intensity={isMobile ? 2 : 3}
      />
      <pointLight
        position={[-10, -10, -5]}
        color="#EC4899"
        intensity={isMobile ? 1 : 1.5}
      />
      {!isMobile && (
        <pointLight position={[0, 5, 8]} color="#ffffff" intensity={0.5} />
      )}

      <Float
        speed={cfg.floatSpeed}
        rotationIntensity={isMobile ? 0.2 : 0.4}
        floatIntensity={isMobile ? 0.3 : 0.6}
      >
        <ThreeBlob
          position={cfg.position}
          scale={cfg.scale}
          color1={cfg.color1}
          color2={cfg.color2}
          speed={cfg.speed}
          distort={cfg.distort}
          isMobile={isMobile}
        />
      </Float>

      <Environment preset="city" />
    </>
  );
}

export default function BlobCanvas({
  variant = "hero",
  isMobile = false,
}: BlobCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{
        antialias: !isMobile, // disable antialiasing on mobile for perf
        alpha: true,
        preserveDrawingBuffer: false,
        powerPreference: isMobile ? "low-power" : "high-performance",
      }}
      // Lower pixel ratio on mobile saves GPU fill-rate
      dpr={isMobile ? [1, 1] : [1, 1.5]}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        const maxDpr = isMobile ? 1 : 1.5;
        gl.setClearColor(0x000000, 0);
        gl.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
      }}
    >
      <Suspense fallback={null}>
        <Scene variant={variant} isMobile={isMobile} />
      </Suspense>
    </Canvas>
  );
}
