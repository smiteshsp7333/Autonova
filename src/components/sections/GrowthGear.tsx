"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const gears = [
  {
    id: "scheduler",
    label: "Meeting Scheduler",
    title: "Calendar automation & dispatch",
    desc: "Route inquiries to team calendars automatically while confirming dates and booking meeting slots without email ping-pong.",
    view: (
      <div className="w-full bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 bg-[#F8FAFC] border-b border-[#E5E7EB] flex items-center justify-between">
          <span className="text-xs font-bold text-[#0A0A0F]">Upcoming Auto-Booked Strategy Calls</span>
          <span className="text-[10px] text-[#6B7280]">Updated just now</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-slate-50 text-[#6B7280] font-semibold">
                <th className="p-3">Client</th>
                <th className="p-3">Assigned Host</th>
                <th className="p-3">Date / Time</th>
                <th className="p-3">Integration Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { client: "Alex Rivera (HoloCorp)", host: "Sarah Jenkins", time: "Jun 24, 10:00 AM", status: "Synced with Google Calendar", badge: "Confirmed" },
                { client: "Olivia Vance (CoreStack)", host: "David Chen", time: "Jun 24, 02:30 PM", status: "Synced with Outlook 365", badge: "Confirmed" },
                { client: "Marcus Brody (PeakFlow)", host: "Maria Gonzalez", time: "Jun 25, 11:15 AM", status: "Synced with Calendly CRM", badge: "Pending Sync" }
              ].map((row, i) => (
                <tr key={i} className="border-b border-[#E5E7EB] hover:bg-slate-50/50">
                  <td className="p-3 font-semibold text-[#0A0A0F]">{row.client}</td>
                  <td className="p-3 text-[#6B7280]">{row.host}</td>
                  <td className="p-3 text-[#6B7280]">{row.time}</td>
                  <td className="p-3 text-[#10B981] font-medium flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    {row.status}
                  </td>
                  <td className="p-3 text-right">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                      row.badge === "Confirmed" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    }`}>{row.badge}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  },
  {
    id: "routing",
    label: "Lead Routing",
    title: "SLA-driven representative routing",
    desc: "Route leads instantly to high-capacity agents or regional sales managers dynamically according to geographic or account value logic.",
    view: (
      <div className="w-full bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 bg-[#F8FAFC] border-b border-[#E5E7EB] flex items-center justify-between">
          <span className="text-xs font-bold text-[#0A0A0F]">Dynamic Agent Allocations</span>
          <span className="text-[10px] text-emerald-600 font-bold">&bull; Real-time Routing Active</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-slate-50 text-[#6B7280] font-semibold">
                <th className="p-3">Lead Account</th>
                <th className="p-3">Route Criteria</th>
                <th className="p-3">Assigned Representative</th>
                <th className="p-3">SLA Timer</th>
                <th className="p-3 text-right">System Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { account: "Apex Global (₹40L ARR)", criteria: "Budget > ₹25L", rep: "Sarah Jenkins (Enterprise Lead)", timer: "Routed in 1.4s", status: "Slack Alert Dispatched" },
                { account: "Nova Systems (₹12L ARR)", criteria: "East Coast Territory", rep: "David Chen (Mid-Market Rep)", timer: "Routed in 0.8s", status: "HubSpot Record Created" },
                { account: "Siren Media (₹20L ARR)", criteria: "Product Focus: AI Agents", rep: "Maria Gonzalez (Technical Lead)", timer: "Routed in 2.1s", status: "Email Draft Scheduled" }
              ].map((row, i) => (
                <tr key={i} className="border-b border-[#E5E7EB] hover:bg-slate-50/50">
                  <td className="p-3 font-semibold text-[#0A0A0F]">{row.account}</td>
                  <td className="p-3 text-[#6B7280]">{row.criteria}</td>
                  <td className="p-3 text-[#374151] font-medium">{row.rep}</td>
                  <td className="p-3 text-[#2563EB] font-medium">{row.timer}</td>
                  <td className="p-3 text-right text-emerald-600 font-bold">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  },
  {
    id: "reports",
    label: "Performance Reports",
    title: "System-wide performance telemetry",
    desc: "Monitor execution success, response latencies, and automation statistics over custom intervals to analyze bottlenecks.",
    view: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-md transition-all duration-200 cursor-default">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Total Automation Triggers</p>
          <h4 className="text-3xl font-black text-[#0A0A0F] mt-2">1,248,320</h4>
          <div className="flex items-center gap-1.5 text-[#10B981] text-[11px] font-semibold mt-4">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            +18.4% MoM Growth
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-md transition-all duration-200 cursor-default">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">System Latency (P95)</p>
          <h4 className="text-3xl font-black text-[#0A0A0F] mt-2">0.24 seconds</h4>
          <div className="flex items-center gap-1.5 text-emerald-600 text-[11px] font-semibold mt-4">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            100% API Uptime SLA
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-md transition-all duration-200 cursor-default">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Saved Manual Workloads</p>
          <h4 className="text-3xl font-black text-[#2563EB] mt-2">4,280 hours</h4>
          <div className="flex items-center gap-1.5 text-[#6B7280] text-[11px] font-light mt-4">
            Across 12 custom pipelines.
          </div>
        </div>
      </div>
    )
  }
];

export default function GrowthGear() {
  const [activeGear, setActiveGear] = useState(0);

  return (
    <section id="growth-gear" className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 flex flex-col items-center"
        >
          <div className="tag-pill mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            Growth Gear
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-4">
            Advanced automation &amp; reporting
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] font-light max-w-2xl leading-relaxed">
            Take complete control of lead lifecycles, schedule events dynamically, and view telemetry metrics.
          </p>
        </motion.div>

        {/* Horizontal Navigation Pills */}
        <div className="flex items-center justify-center gap-3 mb-12 bg-[#F1F5F9] p-1.5 rounded-xl border border-[#E2E8F0] flex-wrap max-w-md w-full">
          {gears.map((gear, i) => {
            const isActive = i === activeGear;
            return (
              <button
                key={gear.id}
                onClick={() => setActiveGear(i)}
                className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer text-center whitespace-nowrap ${
                  isActive
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-[#64748B] hover:text-[#334155] hover:bg-white/50"
                }`}
              >
                {gear.label}
              </button>
            );
          })}
        </div>

        {/* Active Mockup Display */}
        <div className="w-full max-w-5xl bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-6 md:p-8 shadow-sm min-h-[300px] flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#0A0A0F]">{gears[activeGear].title}</h3>
            <p className="text-xs text-[#6B7280] font-light mt-1 max-w-2xl">{gears[activeGear].desc}</p>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGear}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {gears[activeGear].view}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
