"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { MathUtils, type Group } from "three";

// Fixed seed => har baar same particles (hydration/lint safe)
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ count = 700 }: { count?: number }) {
  const positions = useMemo(() => {
    const rand = seeded(42);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 2.6;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#FF6B35"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Orb({ animate }: { animate: boolean }) {
  const group = useRef<Group>(null);
  const rings = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!animate || !group.current) return;

    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      state.pointer.y * 0.25,
      3,
      delta,
    );
    group.current.position.x = MathUtils.damp(
      group.current.position.x,
      state.pointer.x * 0.4,
      3,
      delta,
    );

    if (rings.current) {
      rings.current.rotation.z += delta * 0.2;
      rings.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={group}>
      {/* outer neon shell */}
      <mesh>
        <icosahedronGeometry args={[2.6, 1]} />
        <meshBasicMaterial color="#FBBF24" wireframe transparent opacity={0.28} />
      </mesh>

      {/* inner cyan shell */}
      <mesh>
        <icosahedronGeometry args={[1.8, 2]} />
        <meshBasicMaterial color="#FF6B35" wireframe transparent opacity={0.22} />
      </mesh>

      {/* glowing core */}
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color="#FBBF24" transparent opacity={0.14} />
      </mesh>

      {/* orbit rings */}
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.9, 0.012, 8, 128]} />
          <meshBasicMaterial color="#FF6B35" transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[2.75, 0.01, 8, 128]} />
          <meshBasicMaterial color="#FBBF24" transparent opacity={0.5} />
        </mesh>
      </group>

      <Particles />
    </group>
  );
}

export default function HeroScene() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      frameloop={reduced ? "demand" : "always"}
      eventSource={document.body}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true }}
    >
      <Orb animate={!reduced} />
    </Canvas>
  );
}