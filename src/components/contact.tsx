"use client";
import { useState } from "react";

const parts = ["venkat.vignesh.qa", "gmail.com"];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(parts.join("@"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:" + parts.join("@");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-32 md:px-16">
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">(05) — Contact</p>
      <h2 className="mt-4 font-sans text-6xl font-black leading-[0.9] tracking-tighter md:text-9xl">
        Let&apos;s talk.
      </h2>
      <p className="mt-8 max-w-prose text-lg text-zinc-400">
        Open to QA automation, AI evaluation and software engineering roles.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <button
          onClick={copy}
          aria-live="polite"
          className="rounded-full bg-[#10B981] px-8 py-4 font-bold text-[#0A0A0A] transition hover:brightness-110"
        >
          {copied ? "Copied!" : "Copy Email"}
        </button>
        <a href="https://github.com/vickyrdy" target="_blank" rel="noopener noreferrer"
          className="rounded-full border border-[#1f1f23] px-8 py-4 transition hover:border-[#10B981]">GitHub</a>
        <a href="https://www.linkedin.com/in/venkat-vignesh/" target="_blank" rel="noopener noreferrer"
          className="rounded-full border border-[#1f1f23] px-8 py-4 transition hover:border-[#10B981]">LinkedIn</a>
      </div>
    </section>
  );
}