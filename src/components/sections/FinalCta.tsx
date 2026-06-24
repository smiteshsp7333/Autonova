"use client";

import { motion } from "framer-motion";
import MagneticElement from "@/components/ui/MagneticElement";

interface FinalCtaProps {
  onGetStarted: () => void;
}

export default function FinalCta({ onGetStarted }: FinalCtaProps) {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0A0A0F] relative overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#2563EB]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Centered Brand Mark / Logo Icon */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="w-12 h-12 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-lg shadow-[#2563EB]/25 mb-8"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 20L10.5 4.5C11 3.5 13 3.5 13.5 4.5L21 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 14H17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 max-w-xl"
        >
          Ready to capture, qualify, and convert leads fast?
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-base text-[#9CA3AF] font-light max-w-md mb-8 leading-relaxed"
        >
          Get custom workflows built exactly for your systems. Secure your priority strategy mapping call and check our SLA schedule.
        </motion.p>

        {/* Centered CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center relative z-20"
        >
          <MagneticElement className="w-full sm:w-auto">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto btn-primary text-base shadow-[0_0_24px_rgba(37,99,235,0.4)]"
            >
              Book Your Free Audit
            </button>
          </MagneticElement>
          <MagneticElement className="w-full sm:w-auto" strength={0.1}>
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-colors text-base"
            >
              Contact Sales
            </button>
          </MagneticElement>
        </motion.div>

      </div>
    </section>
  );
}
