"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

const fmt = (v: number, d: number, s: string) =>
  v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) + s;

export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = fmt(to, decimals, suffix);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => { el.textContent = fmt(v, decimals, suffix); },
      onComplete: () => { el.textContent = fmt(to, decimals, suffix); },
    });
    return () => controls.stop();
  }, [inView, to, suffix, decimals]);

  return <span ref={ref}>{fmt(to, decimals, suffix)}</span>;
}