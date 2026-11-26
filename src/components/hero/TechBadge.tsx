"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface TechBadgeProps {
  label: string;
  icon: ReactNode;
  className?: string;
  delay?: number;
}

export function TechBadge({ label, icon, className = "", delay = 0 }: TechBadgeProps) {
  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-2 rounded-xl border border-line bg-card/80 px-3 py-2 text-sm font-medium shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md ${className}`}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {icon}
      <span>{label}</span>
    </motion.div>
  );
}

export function ReactIcon() {
  return (
    <svg
      viewBox="-12 -12 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle r="1.8" fill="#FF6B35" stroke="none" />
      <ellipse rx="10" ry="4" />
      <ellipse rx="10" ry="4" transform="rotate(60)" />
      <ellipse rx="10" ry="4" transform="rotate(120)" />
    </svg>
  );
}

export function NextIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid h-5 w-5 place-items-center rounded-full bg-fg text-[11px] font-bold text-ink"
    >
      N
    </span>
  );
}

export function NodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#FBBF24" />
    </svg>
  );
}