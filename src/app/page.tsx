import { ProjectSlot } from "@/components/project-slot";
import { Reveal } from "@/components/reveal";
import { projects } from "@/data/projects";
import { TextDecode } from "@/components/text-decode";
import { Magnetic } from "@/components/magnetic";
import MetricsBar from "@/components/metrics-bar";
import Work from "@/components/work";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import Nav from "@/components/nav";
import Image from "next/image";
import NameReveal from "@/components/name-reveal";


export default function Home() {
  return (
    <main className="bg-[#0A0A0A] text-[#F4F4F5]">
<section className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 md:px-16">
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
    style={{
      backgroundImage:
        "linear-gradient(to right,#1f1f23 1px,transparent 1px),linear-gradient(to bottom,#1f1f23 1px,transparent 1px)",
      backgroundSize: "48px 48px",
    }}
    
  />
  <Nav />
  <Image
  src="/venkat.jpg"
  alt="Venkat Vignesh"
  width={400}
  height={400}
  preload
  className="absolute right-6 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-2xl border border-[#1f1f23] object-cover grayscale transition duration-500 hover:grayscale-0 md:right-16 md:block lg:h-96 lg:w-96"
/>
  <Reveal>
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
      </span>
      Open to QA &amp; AI Evaluation roles
    </p>

    <h1 className="mt-8 font-sans text-[clamp(3.5rem,14vw,11rem)] font-black leading-[0.9] tracking-tighter text-[#F4F4F5]">
<NameReveal lines={["Venkat", "Vignesh"]} />
    </h1>

    <p className="mt-10 max-w-3xl font-sans text-2xl font-bold tracking-tight md:text-4xl">
      I test AI systems so they fail in the lab, not in production.
    </p>
    <p className="mt-6 max-w-prose text-lg text-zinc-400">
      4+ years in QA &amp; automation, building and evaluating guardrailed RAG agents and Unity systems.
    </p>

    <div className="mt-12 flex flex-wrap gap-4">
      <Magnetic>
        <a href="#projects" className="block rounded-full bg-[#10B981] px-8 py-4 font-bold text-[#0A0A0A]">View projects</a>
      </Magnetic>
      <Magnetic>
        <a href="https://github.com/vickyrdy" target="_blank" rel="noopener noreferrer" className="block rounded-full border border-[#1f1f23] px-8 py-4 hover:border-[#10B981]">GitHub</a>
      </Magnetic>
      <Magnetic>
        <a href="https://www.linkedin.com/in/venkat-vignesh/" target="_blank" rel="noopener noreferrer" className="block rounded-full border border-[#1f1f23] px-8 py-4 hover:border-[#10B981]">LinkedIn</a>
      </Magnetic>
    </div>
  </Reveal>
</section>

      <MetricsBar />
      <Work />

      <Experience />

    <Skills />
    <Contact />
    <Nav />




      <footer className="border-t border-neutral-900 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Venkat Vignesh
      </footer>
    </main>
  );
}