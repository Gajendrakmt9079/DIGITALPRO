"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface ThreeBlobProps {
  position?: [number, number, number];
  scale?: number;
  color1?: string;
  color2?: string;
  speed?: number;
  distort?: number;
  /** Reduce geometry detail and animation speed on mobile */
  isMobile?: boolean;
}

export default function ThreeBlob({
  position = [0, 0, 0],
  scale = 1,
  color1 = "#7C3AED",
  color2 = "#EC4899",
  speed = 1,
  distort = 0.4,
  isMobile = false,
}: ThreeBlobProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const s = isMobile ? speed * 0.5 : speed;
    meshRef.current.rotation.x = Math.sin(t * 0.3 * s) * 0.2;
    meshRef.current.rotation.y = t * 0.15 * s;
    meshRef.current.rotation.z = Math.cos(t * 0.2 * s) * 0.1;
    // Reduce float amplitude on mobile
    meshRef.current.position.y =
      Math.sin(t * 0.5 * s) * (isMobile ? 0.07 : 0.15);
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {/*
       * Mobile: detail=4 (icosahedron subdivisions) → fewer triangles → better perf
       * Desktop: detail=8 → smoother, rounder blob
       */}
      <icosahedronGeometry args={[2, isMobile ? 4 : 8]} />
      <MeshDistortMaterial
        color={color1}
        emissive={color2}
        emissiveIntensity={isMobile ? 0.4 : 0.6}
        roughness={0.05}
        metalness={isMobile ? 0.7 : 0.9}
        distort={distort}
        speed={speed * (isMobile ? 1 : 2)}
        transparent
        opacity={0.95}
      />
    </mesh>
  );
}
