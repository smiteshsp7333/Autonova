"use client";

import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface NodeData {
  name: string;
  color: string;
  pos: [number, number, number];
  speed: number;
}

function EcosystemNodes() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Custom nodes representing the AutoNova Infrastructure Network
  const nodes: NodeData[] = useMemo(() => [
    { name: "AI Agents", color: "#5B8CFF", pos: [ -6, 3, -1 ], speed: 0.3 },
    { name: "Customers", color: "#00C2FF", pos: [ 6, 2.5, -2 ], speed: 0.25 },
    { name: "Data Engine", color: "#8BA8FF", pos: [ 0, 4.5, -3 ], speed: 0.4 },
    { name: "ERP Core", color: "#5B8CFF", pos: [ -5, -2.5, -2 ], speed: 0.2 },
    { name: "CRM Hub", color: "#00C2FF", pos: [ 5, -2, -1 ], speed: 0.35 },
    { name: "Automation Layer", color: "#8BA8FF", pos: [ -1.5, 1, 0 ], speed: 0.5 },
    { name: "Revenue Flow", color: "#00C2FF", pos: [ 2.5, -3.5, -2 ], speed: 0.3 }
  ], []);

  // Track hover states for premium interactions
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      // Gentle overall network rotation
      groupRef.current.rotation.y = Math.sin(time * 0.05) * 0.08;
      groupRef.current.rotation.x = Math.cos(time * 0.03) * 0.04;

      // Make individual nodes drift subtly
      const children = groupRef.current.children;
      nodes.forEach((node, i) => {
        const child = children[i];
        if (child) {
          const offset = i * 1.5;
          child.position.y = node.pos[1] + Math.sin(time * node.speed + offset) * 0.25;
          child.position.x = node.pos[0] + Math.cos(time * (node.speed * 0.8) + offset) * 0.15;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <group key={node.name} position={node.pos}>
          {/* Glowing central sphere for the node */}
          <mesh 
            onPointerOver={() => setHoveredNode(node.name)}
            onPointerOut={() => setHoveredNode(null)}
          >
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshBasicMaterial color={node.color} />
          </mesh>

          {/* Glowing outer ring / field */}
          <mesh>
            <ringGeometry args={[0.3, 0.32, 32]} />
            <meshBasicMaterial 
              color={node.color} 
              transparent 
              opacity={hoveredNode === node.name ? 0.8 : 0.3} 
              side={THREE.DoubleSide} 
            />
          </mesh>

          {/* Premium Glassmorphic Label Overlay */}
          <Html 
            distanceFactor={12} 
            center 
            className="pointer-events-none select-none"
          >
            <div 
              className={`px-4 py-2 rounded-lg border transition-all duration-300 backdrop-blur-md flex items-center gap-2 whitespace-nowrap ${
                hoveredNode === node.name
                  ? "bg-black/80 border-[#5B8CFF] shadow-[0_0_15px_rgba(91,140,255,0.3)] scale-105"
                  : "bg-black/45 border-white/5 shadow-lg"
              }`}
              style={{
                borderColor: hoveredNode === node.name ? node.color : 'rgba(255,255,255,0.08)'
              }}
            >
              <span 
                className="w-2 h-2 rounded-full animate-pulse" 
                style={{ backgroundColor: node.color }} 
              />
              <span className="font-geist-sans font-medium text-xs tracking-wider text-white/95 uppercase">
                {node.name}
              </span>
            </div>
          </Html>
        </group>
      ))}

      {/* Network connection line segments (drawing lines between close nodes dynamically) */}
      <NetworkConnections nodes={nodes} />
    </group>
  );
}

// Separate component to handle line geometry updates
function NetworkConnections({ nodes }: { nodes: NodeData[] }) {
  const linePositions = useMemo(() => {
    const points: number[] = [];
    // Connect all nodes to each other if they are reasonably close
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        points.push(...nodes[i].pos);
        points.push(...nodes[j].pos);
      }
    }
    return new Float32Array(points);
  }, [nodes]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#5B8CFF" transparent opacity={0.06} linewidth={1} />
    </lineSegments>
  );
}

// Background particle field
function ParticleField() {
  const count = 120;
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const baseColor = new THREE.Color("#5B8CFF");
    const accentColor = new THREE.Color("#00C2FF");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25 - 5;

      const mixed = baseColor.clone().lerp(accentColor, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return { positions: pos, colors: col };
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} vertexColors transparent opacity={0.4} sizeAttenuation={true} />
    </points>
  );
}

export default function InfrastructureScene() {
  return (
    <div className="absolute inset-0 w-full h-full opacity-70">
      <Canvas camera={{ position: [0, 0, 12], fov: 55 }} dpr={[1, 2]}>
        <fog attach="fog" args={['#050505', 8, 30]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#5B8CFF" />
        <EcosystemNodes />
        <ParticleField />
      </Canvas>
    </div>
  );
}
