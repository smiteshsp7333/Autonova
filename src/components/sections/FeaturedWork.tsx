"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const projects = [
  { id: 1, client: "Apex Global", desc: "Automated Lead Pipeline that increased close rate by 45%.", color: "#1D4ED8", stat: "+45% CR" },
  { id: 2, client: "Nova Systems", desc: "Bidirectional CRM Data Synchronization across 4 platforms.", color: "#10B981", stat: "0.2s Sync" },
  { id: 3, client: "Siren Media", desc: "24/7 AI Chat Agent deflecting 60% of manual support tickets.", color: "#F59E0B", stat: "-60% Tickets" },
  { id: 4, client: "PeakFlow", desc: "Algorithmic Smart Routing saving 20 hours per week.", color: "#8B5CF6", stat: "-20 Hrs/wk" },
];

export default function FeaturedWork() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  
  // Track cursor position for the floating media reveal
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Spring to make the floating media smooth
  const xSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.5 });
  const ySpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent) => {
    // Check if on touch device to disable floating element
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    // Offset the image so it's centered on cursor (300x200 image)
    x.set(e.clientX - 150);
    y.set(e.clientY - 100);
  };

  return (
    <section id="featured-work" className="py-24 md:py-32 bg-white relative cursor-default" onMouseMove={handleMouseMove}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <div className="tag-pill mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            Case Studies
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold text-[#0A0A0F] tracking-tight leading-none max-w-2xl">
            Automations that drive real revenue
          </h2>
        </motion.div>

        {/* Minimalist List */}
        <div className="border-t border-[#E5E7EB]">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative flex flex-col md:flex-row md:items-center justify-between py-8 md:py-12 border-b border-[#E5E7EB] cursor-pointer"
            >
              <div className="flex flex-col gap-2 relative z-10 md:w-1/2">
                <h3 className="text-3xl md:text-5xl font-bold text-[#0A0A0F] transition-transform duration-300 group-hover:translate-x-4">
                  {project.client}
                </h3>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 md:w-1/2 mt-4 md:mt-0 relative z-10 transition-transform duration-300 group-hover:-translate-x-4">
                <p className="text-sm md:text-base text-[#6B7280] font-medium max-w-sm text-left md:text-right">
                  {project.desc}
                </p>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white mt-2" style={{ backgroundColor: project.color }}>
                  {project.stat}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Media Reveal (Hidden on Mobile automatically by CSS display or pointer media query) */}
      <motion.div
        className="fixed top-0 left-0 w-[300px] h-[200px] pointer-events-none rounded-xl overflow-hidden shadow-2xl z-50 flex items-center justify-center text-white font-bold text-lg hidden md:flex"
        style={{ x: xSpring, y: ySpring }}
        animate={{
          scale: hoveredIdx !== null ? 1 : 0.8,
          opacity: hoveredIdx !== null ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* Render a color block based on the hovered project */}
        {projects.map((p, i) => (
          <div 
            key={p.id} 
            className={`absolute inset-0 transition-opacity duration-300 flex items-center justify-center flex-col gap-2 ${hoveredIdx === i ? "opacity-100" : "opacity-0"}`}
            style={{ backgroundColor: p.color }}
          >
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
            <span className="tracking-widest uppercase text-sm font-bold">View {p.client}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
