"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const nodes = [
  { id: "n8n", label: "n8n", color: "#FF6D5A", position: { x: -150, y: -100 } },
  { id: "make", label: "Make.com", color: "#8A2BE2", position: { x: 150, y: -120 } },
  { id: "zapier", label: "Zapier", color: "#FF4A00", position: { x: -180, y: 80 } },
  { id: "supabase", label: "Supabase", color: "#3ECF8E", position: { x: 160, y: 100 } },
  { id: "postgres", label: "PostgreSQL", color: "#336791", position: { x: 0, y: -180 } },
  { id: "nextjs", label: "Next.js", color: "#FFFFFF", position: { x: 0, y: 160 } },
];

interface Particle {
  left: string;
  top: string;
  duration: number;
  delay: number;
}

export default function DraggableNodeGraph() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setMounted(true);
    // Generate random values only on the client to prevent SSR hydration mismatch
    setParticles(
      [...Array(15)].map(() => ({
        left: `${10 + Math.random() * 80}%`,
        top: `${10 + Math.random() * 80}%`,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 2
      }))
    );
  }, []);

  // 3D Tilt State
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  const rotateX = useTransform(springY, [0, 1], [15, -15]);
  const rotateY = useTransform(springX, [0, 1], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };
  
  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div 
      className="w-full mt-12 mb-12 flex items-center justify-center" 
      style={{ perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        className="relative w-full max-w-[900px] h-[500px] flex items-center justify-center bg-[#0A0A0F] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
      
      {/* Background Decorative Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] h-[300px] rounded-full border border-white/5" />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-white/5" />
      </div>

      {/* Central Core Node */}
      <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 bg-[#2563EB]/20 blur-xl rounded-full animate-pulse" />
        <motion.div 
          className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.4)] relative z-20"
          style={{ transform: "translateZ(50px)" }}
        >
          <span className="text-white font-bold text-sm tracking-wider">AUTONOVA</span>
        </motion.div>
      </div>

      {/* Draggable Satellite Nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          drag
          dragConstraints={{ left: -250, right: 250, top: -200, bottom: 200 }}
          dragElastic={0.2}
          dragSnapToOrigin={true}
          dragTransition={{ bounceStiffness: 200, bounceDamping: 15 }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: node.position.x, y: node.position.y, opacity: 1 }}
          transition={{ 
            duration: 1, 
            delay: i * 0.1, // Replaced Math.random() with index-based delay to avoid hydration issues
            type: "spring", 
            stiffness: 100 
          }}
          whileHover={{ scale: 1.1, zIndex: 50 }}
          whileDrag={{ scale: 1.2, zIndex: 100, cursor: "grabbing" }}
          className="absolute z-20 cursor-grab flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#111114] border border-white/10 shadow-lg backdrop-blur-md"
          style={{ 
            boxShadow: `0 4px 20px ${node.color}20`,
            border: `1px solid ${node.color}40`,
            transform: "translateZ(30px)"
          }}
        >
          <div 
            className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor]" 
            style={{ backgroundColor: node.color, color: node.color }} 
          />
          <span className="text-sm font-semibold text-white/90">{node.label}</span>
        </motion.div>
      ))}

      {/* Decorative Floating Particles */}
      {mounted && particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#2563EB]/40 rounded-full"
          animate={{
            y: ["-10px", "10px", "-10px"],
            x: ["-10px", "10px", "-10px"],
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay
          }}
          style={{
            left: p.left,
            top: p.top
          }}
        />
      ))}
      </motion.div>
    </div>
  );
}
