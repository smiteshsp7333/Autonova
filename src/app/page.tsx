"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import WhyChoose from "@/components/sections/WhyChoose";
import KeyTools from "@/components/sections/KeyTools";
import WhatsInside from "@/components/sections/WhatsInside";
import GrowthGear from "@/components/sections/GrowthGear";
import BentoStats from "@/components/sections/BentoStats";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/layout/Footer";
import ContactModal from "@/components/sections/ContactModal";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="flex min-h-screen flex-col selection:bg-blue-100 selection:text-blue-700 bg-transparent relative">
      <Preloader />
      {/* Global Background Continuity Texture */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />
      
      {/* Global Ambient Glow Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[800px] h-[800px] bg-[#2563EB]/[0.05] blur-[120px] rounded-full pointer-events-none z-50 mix-blend-multiply" />
      <div className="fixed top-[40%] right-[-10%] w-[600px] h-[600px] bg-[#2563EB]/[0.04] blur-[120px] rounded-full pointer-events-none z-50 mix-blend-multiply" />
      <div className="fixed bottom-[-10%] left-[20%] w-[700px] h-[700px] bg-[#2563EB]/[0.05] blur-[120px] rounded-full pointer-events-none z-50 mix-blend-multiply" />

      {/* Global Scroll-Linked Connecting Line */}
      <div className="fixed left-4 md:left-8 top-0 bottom-0 w-[2px] bg-[#E5E7EB] z-50 pointer-events-none hidden sm:block">
        <motion.div 
          className="w-full bg-[#2563EB] origin-top"
          style={{ scaleY, height: "100%" }}
        />
      </div>

      <div className="relative z-10 flex flex-col gap-0">
        <Navbar onContactClick={handleOpenContact} />
        
        {/* 1. HERO SECTION */}
        <Hero onGetStarted={handleOpenContact} />
        
        {/* 2. TRUST STRIP */}
        <TrustStrip />
        
        {/* 3. WHY BUSINESSES CHOOSE AUTONOVA */}
        <WhyChoose />
        
        {/* 4. KEY TOOLS TABBED SECTION */}
        <KeyTools />
        
        {/* 5. WHAT'S INSIDE DARK CONTRAST SECTION */}
        <WhatsInside />
        
        {/* 6. GROWTH GEAR / ADVANCED FEATURES SECTION */}
        <GrowthGear />
        
        {/* 7. STATS + TESTIMONIALS BENTO GRID */}
        <BentoStats />
        
        {/* 8. FAQ SECTION */}
        <Faq />
        
        {/* 9. FINAL CTA BAND */}
        <FinalCta onGetStarted={handleOpenContact} />
        
        {/* 10. FOOTER */}
        <Footer onContactClick={handleOpenContact} />

        {/* Lead Qualification & Booking Modal */}
        <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
      </div>
    </main>
  );
}
