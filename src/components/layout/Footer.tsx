"use client";

import Link from "next/link";

const LogoMonogram = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 20L10.5 4.5C11 3.5 13 3.5 13.5 4.5L21 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 14H17" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0F] border-t border-white/5 pt-20 pb-10 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* 3-Column Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          
          {/* Column 1: Logo + tagline + social icons */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
                <LogoMonogram />
              </div>
              <span className="font-semibold tracking-wide text-white">AutoNova</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs font-light">
              Intelligent systems and enterprise-grade software infrastructure engineered to automate operations and drive scale.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 text-[#9CA3AF]">
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              {/* Twitter */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              {/* GitHub */}
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: "Info" links */}
          <div className="md:pl-12">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-6">Info</h4>
            <ul className="space-y-3.5 text-sm text-white/40 font-light">
              <li>
                <Link href="#why-choose" className="relative transition-colors duration-200 hover:text-[#2563EB] group inline-block">
                  About
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="#key-tools" className="relative transition-colors duration-200 hover:text-[#2563EB] group inline-block">
                  Services
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="#growth-gear" className="relative transition-colors duration-200 hover:text-[#2563EB] group inline-block">
                  Pricing
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: "Resources" links */}
          <div className="md:pl-12">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-6">Resources</h4>
            <ul className="space-y-3.5 text-sm text-white/40 font-light">
              <li>
                <Link href="#faq" className="relative transition-colors duration-200 hover:text-[#2563EB] group inline-block">
                  Blog
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <Link href="#stats-testimonials" className="relative transition-colors duration-200 hover:text-[#2563EB] group inline-block">
                  Case Studies
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
              <li>
                <button 
                  onClick={onContactClick} 
                  className="relative transition-colors duration-200 hover:text-[#2563EB] group inline-block bg-transparent border-none p-0 cursor-pointer text-left font-light text-sm text-white/40"
                >
                  Contact
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#2563EB] group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright centered at the very bottom */}
        <div className="pt-8 border-t border-white/5 text-center text-xs text-white/30 font-mono">
          &copy; {new Date().getFullYear()} AutoNova. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
