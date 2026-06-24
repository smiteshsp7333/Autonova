"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedChatWidget from "@/components/ui/AnimatedChatWidget";

const tabs = [
  {
    id: "lead-automation",
    label: "Lead Automation",
    title: "Capture and triage leads instantly",
    desc: "Our automated pipelines capture incoming inquiries, qualify them based on custom parameters, assign scores, and direct them to the appropriate reps in seconds.",
    mockup: (
      <div className="w-full h-full bg-white p-6 rounded-xl flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#2563EB]" />
            <span className="text-sm font-bold text-[#111114]">Lead Capture Pipeline</span>
          </div>
          <span className="text-[11px] text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-bold border border-emerald-100 uppercase tracking-wide">Live &amp; Active</span>
        </div>
        
        {/* Workflow Nodes */}
        <div className="space-y-6 relative z-10 flex-1 flex flex-col justify-center">
          {/* Animated vertical connecting line */}
          <div className="absolute left-4 top-6 bottom-6 w-[2px] bg-[#E2E8F0] z-0 overflow-hidden">
            <motion.div 
              className="w-full h-12 bg-gradient-to-b from-transparent via-[#2563EB] to-transparent"
              animate={{ y: ["-100%", "500%"] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
            />
          </div>

          <div className="flex items-center gap-4 relative z-10">
            <div className="w-8 h-8 rounded-full bg-[#2563EB] shadow-md shadow-[#2563EB]/20 flex items-center justify-center font-bold text-sm text-white shrink-0">1</div>
            <div className="flex-1 p-3.5 bg-white border border-[#E2E8F0] shadow-[0_2px_8px_rgba(0,0,0,0.04)] rounded-xl">
              <p className="text-sm font-bold text-[#111114]">Webhook Captured</p>
              <p className="text-xs text-[#4B5563] mt-0.5">New lead signup on landing page form</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-8 h-8 rounded-full bg-[#2563EB] shadow-md shadow-[#2563EB]/20 flex items-center justify-center font-bold text-sm text-white shrink-0">2</div>
            <div className="flex-1 p-3.5 bg-blue-50 border border-blue-200 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#2563EB]" />
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#2563EB]">AI Qualification</p>
                <span className="text-[9px] px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-bold uppercase tracking-wider animate-pulse">Processing</span>
              </div>
              <p className="text-xs text-[#4B5563] mt-0.5">Matching budget criteria &amp; operational fit</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-8 h-8 rounded-full bg-[#2563EB] shadow-md shadow-[#2563EB]/20 flex items-center justify-center font-bold text-sm text-white shrink-0">3</div>
            <div className="flex-1 p-3.5 bg-white border border-[#E2E8F0] shadow-[0_2px_8px_rgba(0,0,0,0.04)] rounded-xl">
              <p className="text-sm font-bold text-[#111114]">Automated Handoff</p>
              <p className="text-xs text-[#4B5563] mt-0.5">Post to CRM &amp; trigger team Slack alert</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "crm-sync",
    label: "CRM Sync",
    title: "Zero-latency database synchronization",
    desc: "Ensure absolute consistency by syncing profile parameters, activity tags, and booking timestamps across HubSpot, Salesforce, or your custom databases in real-time.",
    mockup: (
      <div className="w-full h-full bg-white p-6 rounded-xl flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span className="text-xs font-bold text-[#0A0A0F]">Bidirectional Data Mapping</span>
          </div>
          <span className="text-[10px] font-semibold text-[#6B7280]">HubSpot &lt;-&gt; PostgreSQL</span>
        </div>
        
        {/* Mapping Visualization */}
        <div className="space-y-3">
          {[
            { crm: "first_name", local: "firstName", type: "string", status: "Synced" },
            { crm: "email_address", local: "email", type: "email", status: "Synced" },
            { crm: "company_size", local: "employees", type: "number", status: "Synced" },
            { crm: "lead_status", local: "status", type: "enum", status: "Synced" }
          ].map((field, i) => (
            <div key={i} className="flex items-center justify-between text-[10px] p-2 bg-[#F8FAFC] border border-[#F1F5F9] rounded-lg">
              <div className="flex items-center gap-2 w-5/12">
                <span className="font-mono text-[#4F46E5] bg-indigo-50 px-1.5 py-0.5 rounded text-[8px]">{field.crm}</span>
              </div>
              <div className="flex justify-center w-2/12">
                <svg className="w-4 h-4 text-[#9CA3AF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3 21 7 17 11M3 21 7 17 3 13M21 7H3M3 17h18"/></svg>
              </div>
              <div className="flex items-center justify-between w-5/12 pl-2">
                <span className="font-mono text-[#0F766E] bg-teal-50 px-1.5 py-0.5 rounded text-[8px]">{field.local}</span>
                <span className="text-[8px] text-emerald-600 font-bold">{field.status}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
          <span className="text-[9px] text-[#6B7280]">Average latency</span>
          <span className="text-[10px] font-bold text-[#0A0A0F]">0.42 seconds</span>
        </div>
      </div>
    )
  },
  {
    id: "ai-chat-agent",
    label: "AI Chat Agent",
    title: "24/7 intelligent customer response desk",
    desc: "Deploy conversational models built specifically on your company's product catalogs, knowledge base articles, and availability calendars to address inquiries instantly.",
    mockup: <AnimatedChatWidget />
  }
];

export default function KeyTools() {
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  // Check viewport width for mobile fallback
  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 768);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  // Handle scroll mapping to active tab when in desktop (scrollytelling) mode
  useEffect(() => {
    if (!isDesktop) return;

    const container = containerRef.current;
    if (!container) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = container.getBoundingClientRect();
          // The container is 300vh tall. We want to map the scroll progress while the sticky section is pinned.
          // Sticky becomes pinned when rect.top <= 0.
          // It stays pinned until rect.bottom <= window.innerHeight.
          // Total scrollable distance while pinned = containerHeight - window.innerHeight
          const scrollableDistance = rect.height - window.innerHeight;
          
          // Calculate how far we've scrolled into the pinned section
          const scrolled = Math.max(0, -rect.top);
          
          // Calculate progress percentage (0 to 1)
          let progress = scrolled / scrollableDistance;
          progress = Math.max(0, Math.min(1, progress));

          // Map progress to tabs (3 zones)
          let newTab = 0;
          if (progress > 0.33 && progress <= 0.66) newTab = 1;
          if (progress > 0.66) newTab = 2;

          setActiveTab(newTab);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDesktop]);

  const handleTabClick = (idx: number) => {
    if (!isDesktop) {
      setActiveTab(idx);
    } else {
      // Jump scroll position to the corresponding zone
      const container = containerRef.current;
      if (!container) return;
      
      const scrollableDistance = container.getBoundingClientRect().height - window.innerHeight;
      const targetProgress = idx === 0 ? 0 : idx === 1 ? 0.5 : 1;
      const targetY = window.scrollY + container.getBoundingClientRect().top + (scrollableDistance * targetProgress);
      
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section 
      ref={containerRef} 
      id="key-tools" 
      className={`bg-[#F7F8FA] relative ${isDesktop ? "h-[300vh]" : "py-24"}`}
    >
      {/* Sticky Inner Container */}
      <div className={`${isDesktop ? "sticky top-0 h-screen overflow-hidden flex items-center optimize-gpu" : "h-auto"}`}>
        <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-0">
          
          {/* Header Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 md:mb-16 flex flex-col items-start"
          >
            <div className="tag-pill mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              Key Tools
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-4 max-w-2xl">
              AI that moves your business forward &amp; faster
            </h2>
            <p className="text-base sm:text-lg text-[#6B7280] font-light max-w-2xl leading-relaxed">
              Eliminate repetitive tasks and streamline operations using our custom AI tool implementations.
            </p>
          </motion.div>

          {/* Content Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Column — Tab List */}
            <div className="lg:col-span-4 flex flex-col gap-4 justify-center relative">
              {/* Vertical Progress Line (Desktop only) */}
              {isDesktop && (
                <div className="absolute left-[26px] top-4 bottom-4 w-px bg-[#E5E7EB] z-0">
                  <motion.div 
                    className="w-full bg-[#2563EB] origin-top"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: activeTab === 0 ? 0.2 : activeTab === 1 ? 0.5 : 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ height: "100%" }}
                  />
                </div>
              )}

              {tabs.map((tab, idx) => {
                const isActive = idx === activeTab;
                return (
                  <div
                    key={tab.id}
                    onClick={() => handleTabClick(idx)}
                    className={`relative z-10 p-5 rounded-xl cursor-pointer transition-all duration-300 flex gap-4 ${
                      isActive
                        ? "bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[#E5E7EB]"
                        : "bg-transparent hover:bg-white/40 border border-transparent"
                    }`}
                  >
                    {/* Tab Progress Dot */}
                    {isDesktop && (
                      <div className="pt-1.5 flex-shrink-0">
                        <div className={`w-3 h-3 rounded-full border-2 transition-colors duration-300 ${isActive ? "border-[#2563EB] bg-[#2563EB]" : "border-[#D1D5DB] bg-white"}`} />
                      </div>
                    )}

                    <div>
                      <h3 className={`text-base font-bold transition-colors ${
                        isActive ? "text-[#2563EB]" : "text-[#374151]"
                      }`}>
                        {tab.label}
                      </h3>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="mt-2"
                        >
                          <h4 className="text-xs font-semibold text-[#0A0A0F] mb-1.5">{tab.title}</h4>
                          <p className="text-[12px] text-[#6B7280] font-light leading-relaxed">{tab.desc}</p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column — Mockup Preview */}
            <motion.div
              className="lg:col-span-8 bg-[#EEF2F6] rounded-2xl p-6 border border-[#E5E7EB] flex items-center justify-center min-h-[400px]"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-full h-full max-w-2xl max-h-[450px] aspect-[1.4/1] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-[#E5E7EB] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    {tabs[activeTab].mockup}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
