"use client";

import { MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  // reducedMotion="user" => prefers-reduced-motion respect karta hai
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}