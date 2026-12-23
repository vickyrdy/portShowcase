"use client";
import { motion } from "motion/react";

export default function NameReveal({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((t, i) => (
        <span key={t} className="block overflow-hidden pb-[0.12em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {t}
          </motion.span>
        </span>
      ))}
    </>
  );
}