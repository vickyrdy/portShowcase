import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Spotlight } from "@/components/spotlight";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Venkat Vignesh | AI Evaluation & QA Automation",
  description: "I test AI systems so they fail in the lab, not in production. 4+ years in QA & automation, RAG evaluation and Unity.",
  openGraph: {
    title: "Venkat Vignesh | AI Evaluation & QA Automation",
    description: "I test AI systems so they fail in the lab, not in production.",
    type: "website",
    images: ["/venkat.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.variable} ${mono.variable} bg-neutral-950 text-neutral-100 antialiased`}>
        <Providers>
  <Spotlight />
  <div className="relative z-10">{children}</div>
</Providers>
      </body>
    </html>
  );
}