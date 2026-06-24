"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// ─── Count-up Hook ──────────────────────────────────────────────────────────
// Re-triggers every time the element enters the viewport (not just once)
function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  // Use a key to force re-mount / re-run whenever the element re-enters view
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRunKey((k) => k + 1); // bump key → triggers the animation effect below
        } else {
          setCount(0); // reset when scrolled away so next re-entry starts from 0
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (runKey === 0) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [runKey, target, duration]);

  return { count, ref };
}

// ─── Stat Card ──────────────────────────────────────────────────────────────
function StatCard({
  target,
  suffix,
  label,
  subtext,
  variant,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  subtext: string;
  variant: "blue" | "dark";
  delay: number;
}) {
  const { count, ref } = useCountUp(target);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.55, delay }}
      className={`col-span-1 p-8 rounded-2xl flex flex-col justify-between min-h-[250px] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 ease-out relative overflow-hidden border ${
        variant === "blue"
          ? "bg-[#2563EB] text-white border-transparent hover:border-blue-400/40"
          : "bg-[#0A0A0F] text-white border-transparent hover:border-[#2563EB]/40"
      }`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div
        className={`text-5xl font-black tracking-tighter ${
          variant === "dark" ? "text-[#2563EB]" : ""
        }`}
      >
        {count}{suffix}
      </div>
      <div>
        <h4 className="text-base font-bold mb-1">{label}</h4>
        <p
          className={`text-xs font-light leading-relaxed ${
            variant === "blue" ? "text-blue-100" : "text-slate-400"
          }`}
        >
          {subtext}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Testimonial Card ───────────────────────────────────────────────────────
function TestiCard({
  quote,
  name,
  role,
  initials,
  accentColor,
  delay,
}: {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accentColor: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.55, delay }}
      className="lg:col-span-2 bg-white border border-[#E5E7EB] text-[#374151] p-8 rounded-2xl flex flex-col justify-between min-h-[250px] shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-[#2563EB]/30 transition-all duration-200 ease-out"
    >
      <p className="text-sm md:text-base font-light italic leading-relaxed text-[#4B5563] mb-6">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
          style={{ background: `${accentColor}18`, color: accentColor }}
        >
          {initials}
        </div>
        <div>
          <h5 className="font-bold text-xs text-[#0A0A0F]">{name}</h5>
          <p className="text-[10px] text-[#6B7280]">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ───────────────────────────────────────────────────────────
export default function BentoStats() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: false, margin: "-100px" });

  return (
    <section id="stats-testimonials" className="py-24 md:py-32 px-6 bg-[#F7F8FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Header Block */}
        <motion.div
          ref={headerRef}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="tag-pill mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
            Social Proof
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-4">
            Trusted by growing businesses worldwide
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] font-light max-w-2xl leading-relaxed">
            Read what operational leads and technology architects say about our custom automation systems.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-5xl">

          {/* Stat: 70% */}
          <StatCard
            target={70}
            suffix="%"
            label="Fewer Manual Hours"
            subtext="Average reduction in manual repetitive support and booking workflows across clients."
            variant="blue"
            delay={0.1}
          />

          {/* Testimonial 1 */}
          <TestiCard
            quote="AutoNova's custom AI pipelines completely restructured how we qualify inbound leads. Our response time dropped from 8 hours to seconds, and our sales team only talks to pre-qualified prospects now."
            name="Alex Rivera"
            role="CTO at AeroCorp"
            initials="AR"
            accentColor="#2563EB"
            delay={0.2}
          />

          {/* Testimonial 2 */}
          <TestiCard
            quote="Syncing Salesforce and PostgreSQL in real-time was a constant headache. AutoNova built a robust, zero-latency sync pipeline that saved our engineering desk 15 hours a week of manual database repairs."
            name="Olivia Vance"
            role="VP of Operations at CoreStack"
            initials="OV"
            accentColor="#10B981"
            delay={0.3}
          />

          {/* Stat: 10x */}
          <StatCard
            target={10}
            suffix="x"
            label="Faster Routing"
            subtext="Lead distributions mapped to CRM pipelines in under two seconds on average."
            variant="dark"
            delay={0.4}
          />

        </div>

      </div>
    </section>
  );
}
