"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const chars = "!<>-_/[]{}=+*^?#01";

export function TextDecode({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const total = 24;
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
    }, 35);
  }, [text]);

  useEffect(() => {
    run();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [run]);

  return (
    <span className={`relative inline-block ${className ?? ""}`} onMouseEnter={run} aria-label={text}>
      <span className="invisible">{text}</span>
      <span className="absolute inset-0" aria-hidden>{out}</span>
    </span>
  );
}