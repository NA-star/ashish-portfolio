"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { ProfileImage } from "./ProfileImage";
import { NextIcon, NodeIcon, ReactIcon, TechBadge } from "./TechBadge";
import { codeSnippet, profile } from "@/data/portfolio";

const rows: [string, string][] = [
  ["name", codeSnippet.name],
  ["role", codeSnippet.role],
  ["passion", codeSnippet.passion],
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg">
      <div className="relative aspect-4/5">
        {/* tilted neon + cyan frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -rotate-6 rounded-[2rem] p-0.5"
          style={{
            background:
              "linear-gradient(135deg, #B6F36B 0%, rgba(182,243,107,0.1) 45%, #00D9FF 100%)",
            boxShadow:
              "0 0 60px rgba(182,243,107,0.25), 0 0 90px rgba(0,217,255,0.15)",
          }}
        >
          <div className="h-full w-full rounded-[calc(2rem-2px)] bg-ink/80" />
        </div>

        {/* photo card */}
        <div className="absolute inset-5 overflow-hidden rounded-3xl border border-line bg-card">
          {/* Apni photo ke liye: <ProfileImage src="/profile.jpg" ... /> */}
          <ProfileImage src="/profile.jpeg" alt={`${profile.name} profile photo`} />
        </div>

        {/* floating badges */}
        <TechBadge label="React" icon={<ReactIcon />} className="left-0 top-8 sm:-left-4" />
        <TechBadge
          label="Next.js"
          icon={<NextIcon />}
          delay={1.2}
          className="right-0 top-20 sm:-right-4"
        />
        <TechBadge
          label="Node.js"
          icon={<NodeIcon />}
          delay={2.4}
          className="bottom-32 left-0 sm:-left-6"
        />

        {/* code editor panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
          className="absolute -bottom-8 right-0 z-30 w-[90%] -rotate-3 rounded-2xl border border-neon/40 bg-ink2/90 p-4 font-mono text-[11px] leading-relaxed shadow-[0_0_40px_rgba(182,243,107,0.2)] backdrop-blur-md sm:-right-6 sm:w-[80%] sm:text-xs"
        >
          <div className="flex items-start gap-3">
            <ChevronRight size={14} className="mt-0.5 shrink-0 text-neon" aria-hidden="true" />
            <pre className="overflow-x-auto">
              <code>
                <span className="block">
                  <span className="text-aqua">const</span> developer{" "}
                  <span className="text-muted">=</span> {"{"}
                </span>
                {rows.map(([key, value], i) => (
                  <span key={key} className="block pl-4">
                    <span className="text-fg">{key}</span>
                    <span className="text-muted">: </span>
                    <span className="text-neon">&quot;{value}&quot;</span>
                    {i < rows.length - 1 ? "," : ""}
                  </span>
                ))}
                <span className="block">{"};"}</span>
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </div>
  );
}