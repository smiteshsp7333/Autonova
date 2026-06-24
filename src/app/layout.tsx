import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoNova — Intelligent Systems. Engineered Growth.",
  description:
    "AutoNova designs and engineers automation systems, ERP platforms, custom software, and intelligent digital infrastructure that help businesses operate at scale.",
  keywords: [
    "AI Automation",
    "Business Process Automation",
    "ERP Systems",
    "Custom Software Development",
    "SaaS Development",
    "AI Chatbots",
    "CRM Solutions",
    "Workflow Engineering",
    "Enterprise Integrations",
  ],
  authors: [{ name: "AutoNova" }],
  openGraph: {
    title: "AutoNova — Intelligent Systems. Engineered Growth.",
    description:
      "We engineer intelligent systems that automate operations, eliminate inefficiencies, and help businesses scale.",
    type: "website",
    siteName: "AutoNova",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoNova — Intelligent Systems. Engineered Growth.",
    description:
      "We engineer intelligent systems that automate operations, eliminate inefficiencies, and help businesses scale.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050505] text-white flex flex-col min-h-screen relative`}
      >
        <div className="noise-overlay" />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}