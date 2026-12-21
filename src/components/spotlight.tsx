"use client";
import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    const el = document.getElementById("spotlight");
    const move = (e: MouseEvent) => {
      el?.style.setProperty("--x", e.clientX + "px");
      el?.style.setProperty("--y", e.clientY + "px");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      id="spotlight"
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          "radial-gradient(500px circle at var(--x,50%) var(--y,30%), rgba(52,211,153,0.10), transparent 60%)",
      }}
    />
  );
}