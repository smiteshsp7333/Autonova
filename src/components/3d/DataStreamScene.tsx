"use client";

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function DataStream() {
  const linesRef = useRef<THREE.Group>(null);
  const particleRef = useRef<THREE.Points>(null);

  const particleCount = 500;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      linesRef.current.rotation.z = state.clock.elapsedTime * 0.02;
    }
    if (particleRef.current) {
      particleRef.current.rotation.x += 0.0002;
      particleRef.current.rotation.y += 0.0003;
    }
  });

  return (
    <>
      <group ref={linesRef}>
        <mesh>
          <tetrahedronGeometry args={[8]} />
          <meshPhongMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={0.4} wireframe={true} />
        </mesh>
      </group>
      <Points ref={particleRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#0070F3" size={0.03} sizeAttenuation={true} />
      </Points>
    </>
  );
}

export default function DataStreamScene() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
        <fog attach="fog" args={['#050505', 3, 25]} />
        <ambientLight intensity={0.25} />
        <pointLight position={[15, 15, 15]} intensity={0.8} color="#0070F3" />
        <DataStream />
      </Canvas>
    </div>
  );
}
