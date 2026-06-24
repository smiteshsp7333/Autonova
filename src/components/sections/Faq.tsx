"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqItems = [
  {
    question: "How long does setup take?",
    answer: "Typically, custom workflow capture and qualifying setup takes 2 to 4 weeks, depending on the number of systems and fields involved. We build and test everything in a staging environment before pushing live to avoid operational friction."
  },
  {
    question: "Do I need technical knowledge?",
    answer: "Not at all. We handle the full blueprinting, development, system integration, API configurations, and testing. Once live, we provide a unified dashboard to monitor runs, and we manage all ongoing API maintenance."
  },
  {
    question: "What's included in the free audit?",
    answer: "We analyze your current lead response times and manual database entries to identify workflow bottlenecks. We then construct a visual blueprint showing exactly which tasks can be automated and the expected return on investment."
  },
  {
    question: "Can this integrate with my existing tools?",
    answer: "Yes, we connect with all major CRM software (HubSpot, Salesforce), calendars (Google Calendar, Outlook), communications channels (Slack, Teams, WhatsApp), and databases (PostgreSQL, MongoDB) through official endpoints or custom webhooks."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Headline, subtext, and supporting mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="tag-pill mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                Support Center
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-base text-[#6B7280] font-light max-w-sm leading-relaxed">
                Everything you need to know about our custom AI automations, setup SLA, and integrations.
              </p>
            </div>

            {/* Premium Support Graphic */}
            <div className="bg-gradient-to-br from-[#F8FAFC] to-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#2563EB] mb-4 shadow-inner">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M11 11h2"/><path d="M15 11h2"/><path d="M7 11h2"/></svg>
              </div>
              <h4 className="text-sm font-bold text-[#0A0A0F] mb-1">Need specific answers?</h4>
              <p className="text-xs text-[#6B7280] font-light mb-4">Our strategy team is available to help map out your exact integration needs.</p>
              <a href="#growth-gear" className="text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors flex items-center gap-1">
                Contact Support <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Accordion list */}
          <div className="lg:col-span-7 space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = idx === openIndex;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`border rounded-2xl overflow-hidden bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-md transition-all duration-200 ease-out ${
                    isOpen ? "border-[#2563EB] border-l-4" : "border-[#E5E7EB] hover:border-[#2563EB]/40 border-l-4 border-l-transparent"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="text-sm font-bold text-[#0A0A0F] tracking-tight">{item.question}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className={`flex-shrink-0 ${isOpen ? "text-[#2563EB]" : "text-[#6B7280]"}`}
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 pt-0 text-xs text-[#6B7280] font-light leading-relaxed bg-white">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
