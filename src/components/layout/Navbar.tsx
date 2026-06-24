"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import MagneticElement from "@/components/ui/MagneticElement";

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-white/60 backdrop-blur-xl border-b border-white/20 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center shadow-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 20L10.5 4.5C11 3.5 13 3.5 13.5 4.5L21 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 14H17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-semibold text-lg tracking-tight text-[#0A0A0F] group-hover:text-[#2563EB] transition-colors">
            AutoNova
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6B7280]">
          {["About", "Services", "Pricing", "Blog"].map((item) => {
            const hrefs: Record<string, string> = {
              About: "#why-choose",
              Services: "#key-tools",
              Pricing: "#growth-gear",
              Blog: "#faq"
            };
            return (
              <MagneticElement key={item}>
                <Link 
                  href={hrefs[item]} 
                  className="relative transition-colors duration-200 hover:text-[#2563EB] group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </Link>
              </MagneticElement>
            );
          })}
          <MagneticElement>
            <button 
              onClick={onContactClick} 
              className="relative transition-colors duration-200 hover:text-[#2563EB] group bg-transparent border-none p-0 cursor-pointer font-medium text-sm text-[#6B7280]"
            >
              Contact
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
            </button>
          </MagneticElement>
        </nav>
        
        <div>
          <MagneticElement>
            <button 
              onClick={onContactClick}
              className="btn-primary px-5 py-2 cursor-pointer text-xs rounded-lg"
            >
              Get Started
            </button>
          </MagneticElement>
        </div>
      </div>
    </motion.header>
  );
}
