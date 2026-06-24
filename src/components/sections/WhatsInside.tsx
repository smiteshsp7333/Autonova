"use client";

import { motion } from "framer-motion";
import DraggableNodeGraph from "@/components/ui/DraggableNodeGraph";

const features = [
  {
    title: "Lead Scoring",
    desc: "Automatically qualify and prioritize high-value prospects based on company size, budget profile, and behavioral intent metrics.",
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    )
  },
  {
    title: "Workflow Builder",
    desc: "Visually construct, test, and deploy complex cross-platform triggers and actions using our powerful automated system flows.",
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <path d="M10 6h4M10 17h4M7 10v4M17 10v4" />
      </svg>
    )
  },
  {
    title: "Smart Routing",
    desc: "Instantly allocate qualified accounts to corresponding sales executives or account managers based on location, sector, or load capacity.",
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18l6-6-6-6" />
        <path d="M3 12h18" />
      </svg>
    )
  },
  {
    title: "Real-Time Sync",
    desc: "Synchronize client metadata, appointment bookings, and interaction logs bidirectionally across your databases and tools without delay.",
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
      </svg>
    )
  },
  {
    title: "Custom Dashboards",
    desc: "Track custom key performance statistics, automated run counts, and pipeline qualified values in a single pane reporting panel.",
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 17V9M15 17v-4" />
      </svg>
    )
  },
  {
    title: "API Integrations",
    desc: "Connect proprietary internal tools, messaging frameworks, or legacy databases securely via REST endpoints or custom webhooks.",
    icon: (
      <svg className="w-6 h-6 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    )
  }
];

export default function WhatsInside() {
  return (
    <section id="whats-inside" className="py-24 md:py-32 px-6 bg-[#0A0A0F] relative overflow-hidden">
      {/* Soft gradient fade from the light section above */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#F7F8FA] to-transparent opacity-10 pointer-events-none" />
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#2563EB]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold tracking-widest text-[#2563EB] uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            Core Features
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            What&apos;s Inside AutoNova?
          </h2>
          <p className="text-base sm:text-lg text-[#9CA3AF] font-light max-w-2xl leading-relaxed">
            A comprehensive suite of custom systems engineered to automate operations and drive pipeline growth.
          </p>
        </motion.div>

        {/* Interactive Physics Graph */}
        <DraggableNodeGraph />

        {/* 2-row x 3-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-2xl bg-[#111114] border border-white/5 shadow-xl hover:border-[#2563EB]/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#2563EB]/5 transition-all duration-200 ease-out group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-[#2563EB]/20 transition-colors duration-200">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#2563EB] transition-colors duration-200">
                {feature.title}
              </h3>
              <p className="text-sm text-[#9CA3AF] font-light leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
