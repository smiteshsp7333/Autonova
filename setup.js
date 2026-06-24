const fs = require('fs');
const content = `import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoNova | Intelligent Systems",
  description: "Engineering The Future Of Business Systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={\`\${geistSans.variable} \${geistMono.variable} antialiased bg-[#050505] text-white flex flex-col min-h-screen\`}>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}`;
fs.writeFileSync('src/app/layout.tsx', content);
