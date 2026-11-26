"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { BackgroundEffects } from "./BackgroundEffects";
import { HeroVisual } from "./HeroVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { profile, resumeUrl } from "@/data/portfolio";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-x-clip pb-24 pt-16 lg:pt-8"
    >
      <BackgroundEffects />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[55fr_45fr] lg:gap-8">
        {/* Left */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-neon"
          >
            <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#FBBF24]" />
            {profile.availability}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m {profile.name}.
            <span className="ai-gradient-text mt-2 block">{profile.role}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-xl font-semibold leading-snug sm:text-2xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-muted">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/projects">
              Explore My Work <ArrowUpRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={resumeUrl} download variant="outline">
              Download Resume <Download size={18} aria-hidden="true" />
            </ButtonLink>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted"
          >
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-neon" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            <span>{profile.heroTech.join(" • ")}</span>
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* scroll indicator */}
      <a
        href="#explore"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-muted/60 pt-2">
          <span className="scroll-dot h-1.5 w-1 rounded-full bg-neon" />
        </span>
      </a>
    </section>
  );
}