"use client";

import { motion } from "framer-motion";

const partners = [
  {
    name: "Slack",
    logo: (
      <svg className="h-8 md:h-9 w-auto" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0, 2)">
          <path d="M4 10c0-1.657 1.343-3 3-3s3 1.343 3 3v6c0 1.657-1.343 3-3 3s-3-1.343-3-3v-6z" fill="#E01E5A" />
          <path d="M14 10c0-1.657 1.343-3 3-3s3 1.343 3 3v3c0 1.657-1.343 3-3 3s-3-1.343-3-3v-3z" fill="#E01E5A" />
          <path d="M14 4c0-1.657 1.343-3 3-3s3 1.343 3 3v6c0 1.657-1.343 3-3 3s-3-1.343-3-3V4z" fill="#36C5F0" />
          <path d="M24 4c0-1.657 1.343-3 3-3s3 1.343 3 3v3c0 1.657-1.343 3-3 3s-3-1.343-3-3V4z" fill="#36C5F0" />
          <path d="M24 14c0-1.657 1.343-3 3-3s3 1.343 3 3v6c0 1.657-1.343 3-3 3s-3-1.343-3-3v-6z" fill="#2EB67D" />
          <path d="M14 14c0-1.657 1.343-3 3-3s3 1.343 3 3v3c0 1.657-1.343 3-3 3s-3-1.343-3-3v-3z" fill="#2EB67D" />
          <path d="M4 4c0-1.657 1.343-3 3-3s3 1.343 3 3v6c0 1.657-1.343 3-3 3s-3-1.343-3-3V4z" fill="#ECB22E" />
          <path d="M4 14c0-1.657 1.343-3 3-3s3 1.343 3 3v3c0 1.657-1.343 3-3 3s-3-1.343-3-3v-3z" fill="#ECB22E" />
        </g>
        <text x="38" y="21" style={{ fontWeight: 700, fontSize: "19px", fill: "#4A154B", letterSpacing: "-0.03em" }}>slack</text>
      </svg>
    )
  },
  {
    name: "HubSpot",
    logo: (
      <svg className="h-8 md:h-9 w-auto" viewBox="0 0 110 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="14" r="5" fill="none" stroke="#FF7A59" strokeWidth="2.5" />
        <circle cx="12" cy="7" r="2" fill="#FF7A59" />
        <path d="M12 9v10M20 7v14M16 11h8" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
        <text x="32" y="20" style={{ fontWeight: 800, fontSize: "14px", fill: "#2D3E50", letterSpacing: "-0.01em" }}>HubSpot</text>
      </svg>
    )
  },
  {
    name: "Calendly",
    logo: (
      <svg className="h-8 md:h-9 w-auto" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="4" width="20" height="20" rx="4" fill="none" stroke="#006BFF" strokeWidth="2.5" />
        <path d="M10 11h10M10 16h6" stroke="#006BFF" strokeWidth="2.5" strokeLinecap="round" />
        <text x="32" y="20" style={{ fontWeight: 700, fontSize: "15px", fill: "#0B2545", letterSpacing: "-0.02em" }}>Calendly</text>
      </svg>
    )
  },
  {
    name: "Zapier",
    logo: (
      <svg className="h-8 md:h-9 w-auto" viewBox="0 0 100 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12,4 16,14 6,10" fill="#FF4F00" />
        <polygon points="18,18 8,14 14,8" fill="#FF4F00" />
        <text x="28" y="20" style={{ fontWeight: 900, fontSize: "16px", fill: "#FF4F00", letterSpacing: "-0.02em" }}>zapier</text>
      </svg>
    )
  },
  {
    name: "Google Calendar",
    logo: (
      <svg className="h-8 md:h-9 w-auto" viewBox="0 0 145 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="18" height="18" rx="3" fill="none" stroke="#4285F4" strokeWidth="2.5" />
        <text x="9" y="17" style={{ fontWeight: 800, fontSize: "10px", fill: "#4285F4" }}>31</text>
        <text x="28" y="19" style={{ fontWeight: 600, fontSize: "13px", fill: "#374151", letterSpacing: "-0.01em" }}>Google Calendar</text>
      </svg>
    )
  }
];

export default function TrustStrip() {
  return (
    <section className="w-full bg-gradient-to-b from-transparent via-[#F7F8FA]/80 to-transparent py-20 md:py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <p className="text-xl sm:text-2xl font-bold text-[#0A0A0F] text-center mb-10 tracking-tight">
          Trusted by growing businesses worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-16 md:gap-24 lg:gap-32">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-center h-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              {partner.logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
