import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Spotlight } from "@/components/spotlight";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Venkat Vignesh | AI Evaluation & Software Testing",
  description:
    "QA engineer and AI evaluation specialist. RAG agents, test automation, and quality engineering.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.variable} ${mono.variable} font-sans bg-neutral-950 text-neutral-100 antialiased`}>
        <Providers>
  <Spotlight />
  <div className="relative z-10">{children}</div>
</Providers>
      </body>
    </html>
  );
}