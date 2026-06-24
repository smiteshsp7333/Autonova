"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide preloader after 1.5 seconds to ensure styles and layouts settle
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] bg-[#0A0A0F] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle Grid in Background of Preloader */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

          {/* Logo Drawing Animation */}
          <div className="relative z-10 flex flex-col items-center">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#2563EB]">
              <motion.path
                d="M12 2L2 22h20L12 2z"
                initial={{ pathLength: 0, fill: "rgba(37,99,235,0)" }}
                animate={{ pathLength: 1, fill: "rgba(37,99,235,1)" }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              <motion.path
                d="M6 14h12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
              />
            </svg>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-6 flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 bg-[#2563EB] rounded-full animate-pulse" />
              <span className="text-[10px] text-white font-mono tracking-[0.2em] uppercase">Initializing</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
