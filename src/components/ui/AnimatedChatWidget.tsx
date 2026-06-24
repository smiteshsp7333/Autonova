"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

type Message = {
  id: string;
  type: "user" | "ai" | "status";
  text: string;
  delayMs: number; // Delay before showing this message
};

type Scenario = {
  id: string;
  messages: Message[];
};

const scenarios: Scenario[] = [
  {
    id: "lead_qual",
    messages: [
      { id: "1a", type: "user", text: "New lead just filled out the contact form", delayMs: 600 },
      { id: "1b", type: "ai", text: "Got it — qualifying lead now...", delayMs: 800 },
      { id: "1c", type: "status", text: "✓ Lead scored: High Intent (92/100)", delayMs: 1200 },
      { id: "1d", type: "ai", text: "Adding to CRM and notifying sales team", delayMs: 800 },
      { id: "1e", type: "status", text: "✓ Added to HubSpot CRM", delayMs: 600 },
      { id: "1f", type: "status", text: "✓ Slack notification sent to Sarah", delayMs: 400 },
      { id: "1g", type: "status", text: "✓ Follow-up email scheduled for tomorrow 9 AM", delayMs: 500 }
    ]
  },
  {
    id: "whatsapp",
    messages: [
      { id: "2a", type: "user", text: "Incoming WhatsApp from a lapsed client", delayMs: 600 },
      { id: "2b", type: "ai", text: "Analyzing message intent...", delayMs: 800 },
      { id: "2c", type: "status", text: "✓ Intent detected: Pricing Inquiry", delayMs: 1000 },
      { id: "2d", type: "ai", text: "Drafting response based on Q3 pricing matrix", delayMs: 800 },
      { id: "2e", type: "status", text: "✓ Draft approved by policy guardrails", delayMs: 600 },
      { id: "2f", type: "status", text: "✓ Sent WhatsApp reply automatically", delayMs: 500 }
    ]
  },
  {
    id: "meeting",
    messages: [
      { id: "3a", type: "user", text: "Client requested a demo on Thursday", delayMs: 600 },
      { id: "3b", type: "ai", text: "Checking David's availability...", delayMs: 700 },
      { id: "3c", type: "status", text: "✓ Found open slot: Thu 2:00 PM EST", delayMs: 1000 },
      { id: "3d", type: "ai", text: "Sending invite and updating calendar", delayMs: 800 },
      { id: "3e", type: "status", text: "✓ Google Calendar event created", delayMs: 600 },
      { id: "3f", type: "status", text: "✓ Zoom meeting link generated", delayMs: 400 },
      { id: "3g", type: "status", text: "✓ Confirmation email sent", delayMs: 400 }
    ]
  }
];

export default function AnimatedChatWidget() {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const scenario = scenarios[currentScenarioIndex];
    let msgIndex = 0;

    const playNextMessage = () => {
      if (msgIndex >= scenario.messages.length) {
        // Wait 3 seconds, then reset and go to next scenario
        setIsTyping(false);
        timeoutId = setTimeout(() => {
          setVisibleMessages([]);
          setCurrentScenarioIndex((prev) => (prev + 1) % scenarios.length);
        }, 3000);
        return;
      }

      const nextMsg = scenario.messages[msgIndex];
      
      // If AI is about to speak, show typing indicator during the delay
      if (nextMsg.type === "ai") {
        setIsTyping(true);
      } else {
        setIsTyping(false);
      }

      timeoutId = setTimeout(() => {
        setIsTyping(false);
        setVisibleMessages((prev) => [...prev, nextMsg]);
        msgIndex++;
        // Immediately trigger next message logic
        playNextMessage();
      }, nextMsg.delayMs);
    };

    // Start playing
    setVisibleMessages([]);
    playNextMessage();

    return () => clearTimeout(timeoutId);
  }, [currentScenarioIndex]);

  return (
    <div className="relative bg-white rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-[#E2E8F0] overflow-hidden w-full h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 relative z-10 border-b border-[#F1F5F9] pb-3 shrink-0">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] cursor-default">
          <svg className="w-3.5 h-3.5 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 12 2.1 7.1"/><path d="M12 12l9.9 4.9"/></svg>
          <span className="text-[12px] font-semibold text-[#374151]">AutoNova Agent</span>
        </div>
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[10px] text-emerald-600 font-medium">Monitoring</span>
      </div>

      {/* Messages Area */}
      <div className="relative z-10 flex flex-col gap-3 min-h-[180px] overflow-hidden">
        <AnimatePresence mode="popLayout">
          {visibleMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"} w-full`}
            >
              {msg.type === "user" && (
                <div className="max-w-[85%] bg-[#F1F5F9] text-[#374151] rounded-2xl rounded-tr-none px-3.5 py-2.5 text-[11px] font-medium shadow-sm">
                  {msg.text}
                </div>
              )}
              {msg.type === "ai" && (
                <div className="max-w-[85%] bg-[#2563EB] text-white rounded-2xl rounded-tl-none px-3.5 py-2.5 text-[11px] font-light shadow-sm">
                  {msg.text}
                </div>
              )}
              {msg.type === "status" && (
                <div className="max-w-[85%] bg-emerald-50/50 border border-emerald-100/50 text-emerald-700 rounded-xl px-3 py-1.5 text-[10px] font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  {msg.text}
                </div>
              )}
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex justify-start w-full"
            >
              <div className="bg-slate-100 rounded-2xl rounded-tl-none px-3 py-2 flex items-center gap-1.5 w-12 h-8">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="flex items-center gap-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-2 mt-4 shrink-0">
        <div className="flex-1 text-[10px] text-[#9CA3AF] pl-1 font-light">
          Listening to connected webhooks...
        </div>
        <div className="w-6 h-6 rounded bg-[#2563EB] flex items-center justify-center text-white shadow-sm opacity-50">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9"/></svg>
        </div>
      </div>
    </div>
  );
}
