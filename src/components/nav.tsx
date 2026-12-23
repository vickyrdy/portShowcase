"use client";
import { useEffect, useState } from "react";

const links = [
  ["projects", "Work"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["contact", "Contact"],
] as const;

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#1f1f23] bg-[#0A0A0A]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-16">
        <a href="#" className="font-sans text-sm font-black tracking-tight">VV</a>
        <ul className="flex gap-5 text-sm md:gap-8">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`transition-colors ${active === id ? "text-[#10B981]" : "text-zinc-400 hover:text-white"}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}