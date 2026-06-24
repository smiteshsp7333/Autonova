"use client";

import { motion } from "framer-motion";

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-24 md:py-32 px-6 bg-gradient-to-b from-white to-[#F7F8FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="tag-pill mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            Why AutoNova
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-4">
            Why businesses choose AutoNova
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] font-light max-w-2xl leading-relaxed">
            We design, build, and support the systems that connect your stack, qualify your audience, and scale your growth.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
          
          {/* Card 1: Lead Capture Feed */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.0, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#2563EB]/30 transition-all duration-200 flex flex-col justify-between"
          >
            {/* Embedded UI Mockup: Lead List */}
            <div className="w-full bg-white rounded-xl border border-[#E5E7EB] p-4 mb-6 shadow-sm overflow-hidden h-44 flex flex-col justify-center float-animation">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2 mb-3">
                <span className="text-[10px] font-semibold text-[#0A0A0F]">Live Qualified Leads</span>
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              </div>
              <div className="space-y-2">
                {[
                  { name: "Sarah Jenkins", company: "Aero Corp", budget: "₹12L/yr", status: "Qualified" },
                  { name: "David Chen", company: "NexusTech", budget: "₹6L/yr", status: "Review" },
                  { name: "Maria Gonzalez", company: "Vortex Co", budget: "₹15L/yr", status: "Qualified" }
                ].map((lead, i) => (
                  <div key={i} className="flex items-center justify-between text-[11px] p-2 bg-[#F8FAFC] border border-[#F1F5F9] rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center font-bold text-[9px]">
                        {lead.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-[#374151]">{lead.name}</p>
                        <p className="text-[9px] text-[#9CA3AF]">{lead.company}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-[#374151]">{lead.budget}</p>
                      <span className={`inline-block text-[8px] font-bold px-1.5 py-0.5 rounded-full ${
                        lead.status === "Qualified" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                      }`}>{lead.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#0A0A0F] mb-2">Intelligent Lead Capture</h3>
              <p className="text-sm text-[#6B7280] font-light leading-relaxed">
                Qualify incoming leads instantly with custom AI systems that filter budget, intent, and profile requirements automatically.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Simple Bar Chart Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#2563EB]/30 transition-all duration-200 flex flex-col justify-between"
          >
            {/* Embedded UI Mockup: Bar Chart */}
            <div className="w-full bg-white rounded-xl border border-[#E5E7EB] p-4 mb-6 shadow-sm h-44 flex flex-col justify-between float-animation-delayed">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-semibold text-[#0A0A0F]">Weekly Manual Labor Hours</span>
                <span className="text-[11px] font-bold text-red-500">-90% Saved</span>
              </div>
              <div className="flex items-end justify-center gap-8 h-24 pt-6 pb-2 border-b border-[#F1F5F9] px-4">
                <div className="flex flex-col items-center gap-1.5 w-1/3">
                  <div className="w-full bg-[#E2E8F0] rounded-t-md h-14 relative">
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#64748B]">40h</span>
                  </div>
                  <span className="text-[9px] text-[#6B7280] font-medium whitespace-nowrap">Before AI</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 w-1/3">
                  <div className="w-full bg-[#2563EB] rounded-t-md h-1.5 relative">
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#2563EB]">4h</span>
                  </div>
                  <span className="text-[9px] text-[#2563EB] font-bold whitespace-nowrap">AutoNova</span>
                </div>
              </div>
              <p className="text-[8.5px] text-center text-[#9CA3AF] font-light">Average metrics based on 45 operational audits.</p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#0A0A0F] mb-2">Connected Ecosystems</h3>
              <p className="text-sm text-[#6B7280] font-light leading-relaxed">
                Connect your CRM, calendar, marketing software, and messaging applications to run one cohesive business, not isolated islands.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Automation Status Panel */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#2563EB]/30 transition-all duration-200 flex flex-col justify-between"
          >
            {/* Embedded UI Mockup: Automation Status Panel */}
            <div className="w-full bg-white rounded-xl border border-[#E5E7EB] p-4 mb-6 shadow-sm h-44 flex flex-col justify-center float-animation">
              <div className="flex justify-between items-center pb-2 mb-3 border-b border-[#F1F5F9]">
                <span className="text-[10px] font-semibold text-[#0A0A0F]">Operational Status</span>
                <span className="text-[9px] font-medium text-[#9CA3AF]">v2.1</span>
              </div>
              <div className="space-y-2">
                {[
                  { action: "Sync Lead to HubSpot CRM", system: "Integrations", status: "Active", time: "0.2ms" },
                  { action: "Draft qualified welcome email", system: "AI Writer", status: "Active", time: "1.4s" },
                  { action: "Notify sales team slack channel", system: "Webhooks", status: "Complete", time: "12ms" }
                ].map((task, i) => (
                  <div key={i} className="flex items-center justify-between text-[10px] p-1.5 border border-[#F1F5F9] rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                      <div>
                        <p className="font-medium text-[#374151] line-clamp-1">{task.action}</p>
                        <p className="text-[8px] text-[#9CA3AF]">{task.system}</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold text-emerald-600">{task.status}</p>
                      <p className="text-[8px] text-[#9CA3AF]">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#0A0A0F] mb-2">Scalable Systems</h3>
              <p className="text-sm text-[#6B7280] font-light leading-relaxed">
                Build reliable processes that never take sick days, scale automatically under heavy traffic, and ensure absolute operational consistency.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
