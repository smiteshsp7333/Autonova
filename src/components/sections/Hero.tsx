"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import AnimatedChatWidget from "@/components/ui/AnimatedChatWidget";
import MagneticElement from "@/components/ui/MagneticElement";

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {

  // Scroll parallax refs
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Hero content fades out + scales down as user scrolls
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.95]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], [0, -30]);

  // Mouse parallax state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return; // Ignore on touch
    
    // Normalize mouse position between -1 and 1
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    setMousePosition({ x, y });
  };

  // Smooth springs for parallax so it feels floaty
  const smoothMouseX = useSpring(mousePosition.x, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mousePosition.y, { stiffness: 50, damping: 20 });

  // foreground shifts with mouse, background shifts against mouse
  const fgX = useTransform(smoothMouseX, [-1, 1], [-15, 15]);
  const fgY = useTransform(smoothMouseY, [-1, 1], [-15, 15]);
  
  const bgX = useTransform(smoothMouseX, [-1, 1], [15, -15]);
  const bgY = useTransform(smoothMouseY, [-1, 1], [15, -15]);

  return (
    <section ref={heroRef} onMouseMove={handleMouseMove} className="hero-grid-pattern optimize-gpu relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden pt-28 pb-16 bg-white">
      {/* Soft blue accent glow top-right */}
      <motion.div 
        style={{ x: bgX, y: bgY }}
        className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/5 blur-[120px] rounded-full pointer-events-none" 
      />

      {/* Scroll-linked content wrapper — fades + scales down on scroll */}
      <motion.div
        style={{ opacity: contentOpacity, scale: contentScale, y: contentY }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-7xl mx-auto w-full optimize-gpu"
      >
        
        {/* Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="tag-pill mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
          SUPERCHARGE YOUR AI WORKFLOWS
        </motion.div>

        {/* Headline with Staggered Text Reveal */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold mb-6 max-w-[950px] tracking-tight leading-[1.1] text-[#0A0A0F] flex flex-wrap justify-center gap-x-4 gap-y-1">
          {[
            { text: "We Build AI Systems That", color: "text-[#0A0A0F]" },
            { text: "Capture, Qualify & Convert", color: "text-[#2563EB]" },
            { text: "Your Leads — On Autopilot", color: "text-[#0A0A0F]" }
          ].map((line, i) => (
            <span key={i} className="overflow-hidden inline-flex">
              <motion.span
                className={line.color}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtext */}
        <motion.p 
          className="text-base sm:text-lg text-[#6B7280] max-w-2xl mb-8 leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          We design and build custom AI automations, websites, and dashboards that save you time and grow your business — no tech headaches, we handle it all.
        </motion.p>
        
        {/* Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticElement className="w-full sm:w-auto">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto btn-primary cursor-pointer text-base"
            >
              Book a Free Audit Call
            </button>
          </MagneticElement>
          <MagneticElement className="w-full sm:w-auto" strength={0.1}>
            <a href="#why-choose" className="w-full sm:w-auto block">
              <button className="w-full btn-secondary cursor-pointer text-base">
                See Our Work
              </button>
            </a>
          </MagneticElement>
        </motion.div>

        {/* Trust Microcopy */}
        <motion.p
          className="text-xs text-[#9CA3AF] mt-4 mb-16 font-medium tracking-wide flex items-center justify-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <svg className="w-3.5 h-3.5 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
          No Setup Fees
          <span className="text-[#E5E7EB]">•</span>
          <svg className="w-3.5 h-3.5 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          Cancel Anytime
          <span className="text-[#E5E7EB]">•</span>
          <svg className="w-3.5 h-3.5 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="m9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          24-Hour SLA
        </motion.p>

        {/* Redesigned Product/Dashboard Screenshot Mockup Container */}
        <motion.div
          className="relative w-full max-w-5xl bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.04)] overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ x: fgX, y: fgY }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header elements for the product-shot style */}
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4 mb-6">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
              <span className="text-[11px] font-mono text-[#9CA3AF] ml-3">autonova_workspace_v1.0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#EEF2F6] border border-[#E2E8F0] text-[10px] font-medium text-[#64748B]">
                <span className="w-1 h-1 rounded-full bg-[#10B981] animate-pulse" />
                Live Pipelines
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Decorative Line Chart */}
            <motion.div 
              className="lg:col-span-3 bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-sm relative overflow-hidden"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Efficiency Boost</p>
                  <h4 className="text-xl font-bold text-[#0A0A0F] mt-0.5">+84.2%</h4>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[9px] font-semibold text-[#2563EB] border border-[#2563EB]/10">AI Active</span>
              </div>
              {/* Mini SVG Line Chart */}
              <div className="h-16 w-full mt-4">
                <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chart-grad-left" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,35 Q15,32 30,22 T60,25 T90,5 L100,5 L100,40 L0,40 Z" fill="url(#chart-grad-left)" />
                  <path d="M0,35 Q15,32 30,22 T60,25 T90,5" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="90" cy="5" r="3" fill="#2563EB" />
                </svg>
              </div>
              <p className="text-[9px] text-[#6B7280] font-light mt-2">Calculated from 12k automated triggers.</p>
            </motion.div>

            {/* Center Chat Widget (Floating Redesigned) */}
            <div className="lg:col-span-6 w-full h-[350px]">
              <AnimatedChatWidget />
            </div>

            {/* Right Decorative Line Chart */}
            <motion.div 
              className="lg:col-span-3 bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-sm relative overflow-hidden"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Operational Hours</p>
                  <h4 className="text-xl font-bold text-[#0A0A0F] mt-0.5">-70% Saved</h4>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[9px] font-semibold text-[#10B981] border border-[#10B981]/10">Auto-Run</span>
              </div>
              {/* Mini SVG Area/Line Chart */}
              <div className="h-16 w-full mt-4">
                <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chart-grad-right" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,10 Q20,15 40,25 T80,32 L100,35 L100,40 L0,40 Z" fill="url(#chart-grad-right)" />
                  <path d="M0,10 Q20,15 40,25 T80,32 L100,35" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="100" cy="35" r="3" fill="#10B981" />
                </svg>
              </div>
              <p className="text-[9px] text-[#6B7280] font-light mt-2">Frees up 35+ hours/week per employee.</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
