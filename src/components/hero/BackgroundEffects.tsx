"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";

// Deterministic values => hydration mismatch nahi hoga
const particles = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: 2 + (i % 3),
  delay: `${(i % 7) * 0.8}s`,
  duration: `${6 + (i % 5) * 1.5}s`,
  color: i % 4 === 0 ? "#00D9FF" : "#B6F36B",
}));

const gridStyle: CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(37,48,61,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(37,48,61,0.35) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
  maskImage:
    "radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)",
};

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0" style={gridStyle} />

      {/* neon green glow (top-left) */}
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-neon/15 blur-[120px]" />

      {/* cyan glow (bottom-right) */}
      <div className="absolute -bottom-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-aqua/20 blur-[140px]" />

      {/* flowing curves */}
      <motion.div
        className="absolute inset-0"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          className="h-full w-full opacity-60"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#B6F36B" stopOpacity="0" />
              <stop offset="0.5" stopColor="#B6F36B" stopOpacity="0.5" />
              <stop offset="1" stopColor="#00D9FF" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <path
            d="M-50 700 C 300 560, 600 820, 900 640 S 1300 520, 1500 600"
            stroke="url(#curveGradient)"
            strokeWidth="1.5"
          />
          <path
            d="M-50 745 C 350 620, 650 860, 950 690 S 1300 580, 1500 660"
            stroke="url(#curveGradient)"
            strokeWidth="1"
            opacity="0.6"
          />
        </svg>
      </motion.div>

      {/* particles (mobile pe sirf pehle 6) */}
      {particles.map((p, i) => (
        <span
          key={i}
          className={`particle absolute rounded-full ${i >= 6 ? "hidden md:block" : ""}`}
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 8px ${p.color}`,
              "--dur": p.duration,
              "--delay": p.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}