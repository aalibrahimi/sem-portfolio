"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { GlowField } from "./GlowField";

/**
 * Hero — short, showcase-led opener.
 *
 * Different "view" from Ali's cinematic single-column scroll:
 *   - Two-line eyebrow (CodeWithAli affiliation up front)
 *   - Big name + role on a single screen
 *   - Subtitle is short — the work below is the centerpiece
 *   - Two CTAs sit on top, not buried under parallax
 *   - Two glow spots (blue top-left, violet bottom-right) instead
 *     of the single rotating gradient on Ali's flagship
 */

const APPLE_EASE = [0.32, 0.72, 0, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col items-start justify-center overflow-hidden pt-24 pb-20"
    >
      {/* Two glow spots — different colors, opposite corners */}
      <GlowField
        color="blue"
        position="20% 25%"
        size="55% 50%"
        intensity={0.22}
      />
      <GlowField
        color="violet"
        position="85% 80%"
        size="50% 45%"
        intensity={0.13}
      />

      {/* Diagonal grid overlay — gives depth without competing */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
        }}
      />

      <div className="container-page relative z-10 w-full">
        {/* Eyebrow row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: APPLE_EASE }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="pulse-blue" />
          <span className="type-eyebrow">
            CodeWithAli · Web Developer · 2026
          </span>
        </motion.div>

        {/* Name + role */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.15, ease: APPLE_EASE }}
          className="type-display-xl text-[var(--color-ink)] max-w-[14ch]"
        >
          Sem builds
          <br />
          the
          <span
            className="italic font-light"
            style={{
              background:
                "linear-gradient(180deg, #ffffff 0%, rgba(10, 132, 255, 0.85) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {" "}
            web.
          </span>
        </motion.h1>

        {/* Subtitle — single sentence, restrained */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: APPLE_EASE }}
          className="type-body-lg text-[var(--color-ink-2)] mt-10 max-w-[52ch]"
        >
          Apps, dashboards, and brand sites — shipped end-to-end for the
          studio's clients. Production code, real performance budgets, and
          design that earns the second meeting.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: APPLE_EASE }}
          className="flex flex-wrap items-center gap-3 mt-12"
        >
          <a href="#work" className="btn btn-primary">
            See the work
            <ArrowDownRight size={18} strokeWidth={2.2} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Start a project
            <ArrowRight size={18} strokeWidth={2.2} />
          </a>
        </motion.div>

        {/* Meta strip — tiny credits row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.1 }}
          className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 type-mono text-[var(--color-ink-3)]"
        >
          <span>· 40+ shipped projects</span>
          <span>· 12 active clients</span>
          <span>· Based in California</span>
          <span>· Available · Q3 2026</span>
        </motion.div>
      </div>
    </section>
  );
}
