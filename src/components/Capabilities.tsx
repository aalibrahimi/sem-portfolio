"use client";

import { motion } from "motion/react";
import { GlowField } from "./GlowField";
import { CAPABILITIES, STATS } from "@/lib/projects";

/**
 * Capabilities — what Sem builds, in three buckets.
 * Sits beneath the showcase as a "what you can hire me for" beat.
 *
 * Visual difference vs Ali's flagship: structured 3-up grid with a
 * stat row above, instead of a vertical kinetic word marquee.
 */

const APPLE_EASE = [0.32, 0.72, 0, 1] as const;

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative py-24 md:py-36 overflow-hidden border-t border-[var(--color-line)]"
    >
      <GlowField
        color="violet"
        position="100% 50%"
        size="60% 70%"
        intensity={0.1}
      />

      <div className="container-page relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: APPLE_EASE }}
          className="mb-16 max-w-[42ch]"
        >
          <div className="type-eyebrow mb-4">Capabilities</div>
          <h2 className="type-display-lg text-[var(--color-ink)]">
            What I can build for you.
          </h2>
        </motion.div>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px mb-20 rounded-2xl overflow-hidden"
          style={{ background: "var(--color-line)" }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: APPLE_EASE,
              }}
              className="bg-[var(--color-surface)] p-7 md:p-9"
            >
              <div className="type-display-md text-[var(--color-ink)] mb-2">
                {stat.value}
              </div>
              <div className="type-mono text-[var(--color-ink-3)]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CAPABILITIES.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: APPLE_EASE,
              }}
              className="card p-8 hover-glow"
            >
              <div
                className="size-9 rounded-lg flex items-center justify-center mb-6 type-mono"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,132,255,0.22), rgba(10,132,255,0.06))",
                  border: "1px solid rgba(10,132,255,0.35)",
                  color: "rgba(180,210,255,0.95)",
                }}
              >
                0{i + 1}
              </div>
              <h3 className="type-title text-[var(--color-ink)] mb-3">
                {c.title}
              </h3>
              <p className="type-body text-[var(--color-ink-2)] mb-6">
                {c.body}
              </p>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {c.items.map((item) => (
                  <li
                    key={item}
                    className="type-mono text-[var(--color-ink-3)] flex items-center gap-2"
                  >
                    <span className="text-[var(--color-accent)]">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
