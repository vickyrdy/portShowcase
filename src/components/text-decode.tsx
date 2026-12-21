"use client";
import { useRef, useState } from "react";

const chars = "!<>-_/[]{}=+*^?#01";

export function TextDecode({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const total = 20;
    timer.current = setInterval(() => {
      frame++;
      const reveal = Math.floor((frame / total) * text.length);
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < reveal ? c : chars[Math.floor(Math.random() * chars.length)]))
          .join("")
      );
      if (frame >= total) {
        clearInterval(timer.current!);
        setOut(text);
      }
    }, 40);
  };

  return (
    <span className={className} onMouseEnter={run} aria-label={text}>
      {out}
    </span>
  );
}