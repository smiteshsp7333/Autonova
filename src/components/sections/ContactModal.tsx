"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    projectType: "",
    challenges: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setCompleted(true);
    }, 2000);
  };

  // Confetti effect on success
  useEffect(() => {
    if (completed && isOpen) {
      const createParticle = () => {
        const container = document.getElementById("modal-confetti-container");
        if (!container) return;
        const particle = document.createElement("div");
        const size = Math.random() * 8 + 4;
        const colors = ["#2563EB", "#1D4ED8", "#93C5FD", "#DBEAFE"];
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.position = "absolute";
        particle.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        particle.style.left = "50%";
        particle.style.top = "50%";
        particle.style.pointerEvents = "none";
        particle.style.zIndex = "100";
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 60 + Math.random() * 140;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 60;
        
        particle.style.transition = "all 1.2s cubic-bezier(0.1, 0.8, 0.3, 1)";
        particle.style.transform = `translate(-50%, -50%) scale(1)`;
        particle.style.opacity = "1";
        container.appendChild(particle);
        
        void particle.offsetWidth;
        particle.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0) rotate(${Math.random() * 360}deg)`;
        particle.style.opacity = "0";
        setTimeout(() => particle.remove(), 1200);
      };
      
      for (let i = 0; i < 50; i++) {
        setTimeout(createParticle, i * 12);
      }
    }
  }, [completed, isOpen]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const inputClass = "peer w-full bg-white border border-[#E5E7EB] rounded-xl px-12 py-3.5 text-[#0A0A0F] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all placeholder-transparent text-sm relative z-10";
  const labelClass = "absolute left-12 top-3.5 text-[#9CA3AF] text-sm transition-all duration-300 peer-focus:-translate-y-3 peer-focus:text-[10px] peer-focus:text-[#2563EB] peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-translate-y-3 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#6B7280] peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1 z-20 pointer-events-none";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0F]/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 md:p-8 overflow-hidden z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-[#9CA3AF] hover:text-[#0A0A0F] hover:bg-[#F7F8FA] transition-all"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <AnimatePresence mode="wait">
              {!completed ? (
                <motion.div
                  key="form-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <div className="mb-6 pr-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/5 text-[10px] font-bold tracking-widest text-[#2563EB] uppercase mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                      Get Started
                    </span>
                    <h3 className="text-2xl font-bold text-[#0A0A0F] tracking-tight">
                      Book Your Free Strategy Call
                    </h3>
                    <p className="text-sm text-[#6B7280] font-light mt-1.5">
                      Tell us about your processes and systems. We&apos;ll help you map out custom AI automation blueprints.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="relative group">
                        <input type="text" id="modal-name" value={formData.name} onChange={(e) => handleInputChange("name", e.target.value)} className={inputClass} placeholder="Name" required />
                        <label htmlFor="modal-name" className={labelClass}>Full Name</label>
                        <svg className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-[15px] group-focus-within:text-[#2563EB] transition-colors z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      </div>

                      {/* Company */}
                      <div className="relative group">
                        <input type="text" id="modal-company" value={formData.company} onChange={(e) => handleInputChange("company", e.target.value)} className={inputClass} placeholder="Company" required />
                        <label htmlFor="modal-company" className={labelClass}>Company</label>
                        <svg className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-[15px] group-focus-within:text-[#2563EB] transition-colors z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="relative group">
                      <input type="email" id="modal-email" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} className={inputClass} placeholder="Email" required />
                      <label htmlFor="modal-email" className={labelClass}>Corporate Email</label>
                      <svg className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-[15px] group-focus-within:text-[#2563EB] transition-colors z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    </div>

                    {/* Project Type */}
                    <div className="relative group">
                      <select id="modal-projectType" value={formData.projectType} onChange={(e) => handleInputChange("projectType", e.target.value)} className={`${inputClass} appearance-none`} required>
                        <option value="" disabled className="text-[#9CA3AF]">Select Primary Focus</option>
                        <option value="AI Automation">AI Automation Pipeline</option>
                        <option value="Custom Software">Custom Software Architecture</option>
                        <option value="CRM Integration">CRM &amp; Data Integration</option>
                        <option value="Other">Other Transformation</option>
                      </select>
                      <svg className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-[15px] group-focus-within:text-[#2563EB] transition-colors z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                      <svg className="w-3.5 h-3.5 text-[#9CA3AF] absolute right-4 top-[17px] pointer-events-none z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>

                    {/* Challenges */}
                    <div className="relative group">
                      <textarea id="modal-challenges" value={formData.challenges} onChange={(e) => handleInputChange("challenges", e.target.value)} className={`${inputClass} min-h-[90px] resize-y`} placeholder="Challenges" required />
                      <label htmlFor="modal-challenges" className={labelClass}>Operational Bottlenecks</label>
                      <svg className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-4 group-focus-within:text-[#2563EB] transition-colors z-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary disabled:opacity-70 mt-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing Parameters...
                        </span>
                      ) : (
                        "Submit Request & Check SLA"
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-content"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10 relative"
                >
                  <div id="modal-confetti-container" className="absolute inset-0 pointer-events-none" />

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
                    className="w-16 h-16 rounded-full bg-[#2563EB] flex items-center justify-center mb-6 shadow-lg shadow-[#2563EB]/25"
                  >
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </motion.div>

                  <h3 className="text-xl font-bold text-[#0A0A0F] mb-2">Transmission Successful</h3>
                  <p className="text-sm text-[#6B7280] font-light max-w-sm">
                    Thank you. We have received your parameters and will respond within our <span className="font-semibold text-[#374151]">24-Hour SLA</span>.
                  </p>

                  <button
                    onClick={() => {
                      setCompleted(false);
                      setFormData({ name: "", company: "", email: "", projectType: "", challenges: "" });
                      onClose();
                    }}
                    className="mt-6 px-6 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] hover:bg-[#EEF0F3] text-xs font-semibold text-[#374151] transition-all"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
