"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
  ContactShadows,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";

function SmokeParticles3D() {
  const ref = useRef<THREE.Points>(null);
  const count = 120;

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.6;
      pos[i * 3 + 1] = 0.8 + Math.random() * 1.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
      vel[i * 3] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 1] = 0.008 + Math.random() * 0.012;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      if (pos[i * 3 + 1] > 2.5) {
        pos[i * 3] = (Math.random() - 0.5) * 0.4;
        pos[i * 3 + 1] = 0.9 + Math.random() * 0.3;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#e8e0ff"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ProductPlane({ imageUrl }: { imageUrl: string }) {
  const texture = useTexture(imageUrl);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[3.2, 2.13]} />
        <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
      </mesh>
      <SmokeParticles3D />
      <pointLight position={[0, 1, 1]} intensity={1.5} color="#a855f7" />
      <pointLight position={[1, 0, 2]} intensity={0.8} color="#3b82f6" />
    </group>
  );
}

function Scene({ imageUrl }: { imageUrl: string }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight position={[5, 5, 5]} intensity={1.5} angle={0.4} penumbra={1} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.8}
        autoRotate
        autoRotateSpeed={0.8}
      />
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}>
        <ProductPlane imageUrl={imageUrl} />
      </Float>
      <ContactShadows
        position={[0, -1.3, 0]}
        opacity={0.45}
        scale={8}
        blur={2.5}
        color="#a855f7"
      />
      <Environment preset="night" />
    </>
  );
}

interface Vape4DViewProps {
  imageUrl?: string;
  className?: string;
}

export default function Vape4DView({
  imageUrl = "/images/products/aurora-x-pro.png",
  className = "",
}: Vape4DViewProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0a0a0a] to-[#050505] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.1)_0%,transparent_65%)]" />
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        className="!h-full !w-full"
        style={{ height: "100%", minHeight: 420 }}
      >
        <Suspense fallback={null}>
          <Scene imageUrl={imageUrl} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-3">
        <span className="rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-xs text-white/40 backdrop-blur-sm">
          Drag to rotate 360°
        </span>
        <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1.5 text-xs text-purple-300/60 backdrop-blur-sm">
          4D View
        </span>
      </div>
    </div>
  );
}
