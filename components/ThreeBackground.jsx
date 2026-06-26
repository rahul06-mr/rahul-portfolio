"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useMemo } from "react";

function Globe() {
  return (
    <Sphere args={[1.8, 64, 64]}>
      <meshStandardMaterial
        color="#3b82f6"
        wireframe
        transparent
        opacity={0.35}
      />
    </Sphere>
  );
}

function Particles() {
  const particles = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 1000; i++) {
      positions.push(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );
    }
    return new Float32Array(positions);
  }, []);

  return (
    <Points positions={particles} stride={3}>
      <PointMaterial transparent size={0.03} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} />

        <Globe />
        <Particles />

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}