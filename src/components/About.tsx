"use client";

import { motion } from "motion/react";
import { GlowField } from "./GlowField";

/**
 * About — short, side-by-side layout.
 * Different from Ali's because the focus is "what does this engineer
 * do at the studio" rather than personal narrative — we keep it
 * tight and lead with the CodeWithAli affiliation.
 */

const APPLE_EASE = [0.32, 0.72, 0, 1] as const;

const PRINCIPLES = [
  {
    title: "Working code beats polished slides.",
    body:
      "Every project gets a runnable demo before the second client meeting.",
  },
  {
    title: "Performance is a feature, not a polish step.",
    body:
      "Lighthouse 95+ is the floor, not the ceiling — measured every deploy.",
  },
  {
    title: "Hand off, don't toss over the wall.",
    body:
      "Docs, runbooks, and a recorded walkthrough ship with every release.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-36 overflow-hidden border-t border-[var(--color-line)]"
    >
      <GlowField
        color="blue"
        position="0% 100%"
        size="70% 60%"
        intensity={0.1}
      />

      <div className="container-page relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left — narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: APPLE_EASE }}
            className="md:col-span-7"
          >
            <div className="type-eyebrow mb-4">About</div>
            <h2 className="type-display-lg text-[var(--color-ink)] mb-8 max-w-[18ch]">
              Studio engineer. Generalist by design.
            </h2>
            <div className="space-y-5 text-[var(--color-ink-2)] type-body-lg max-w-[58ch]">
              <p>
                I'm <span className="text-[var(--color-ink)] font-medium">Sem Seem</span>,
                a developer at{" "}
                <span className="text-[var(--color-ink)] font-medium">
                  CodeWithAli
                </span>
                . I lead the technical build for our flagship products and
                client engagements — the apps, dashboards, and brand sites
                that ship with our name on them.
              </p>
              <p>
                My day shifts between a Next.js feature branch on a Monday
                and a kickoff call with a fintech founder on a Thursday.
                Most clients meet me as the engineer who explains the
                tradeoffs and the designer who pushes for the second
                revision — that's the seat the studio asks me to hold.
              </p>
              <p className="text-[var(--color-ink-3)]">
                Outside the laptop: bouldering, third-wave coffee, the
                same five albums on rotation.
              </p>
            </div>
          </motion.div>

          {/* Right — principles list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: APPLE_EASE }}
            className="md:col-span-5"
          >
            <div className="card p-2">
              <div className="px-6 pt-6 pb-3 type-mono text-[var(--color-ink-3)]">
                · How I work
              </div>
              <ul className="list-none p-0 m-0">
                {PRINCIPLES.map((p, i) => (
                  <li
                    key={p.title}
                    className="px-6 py-5 border-t border-[var(--color-line)]"
                  >
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="type-mono text-[var(--color-accent)]">
                        0{i + 1}
                      </span>
                      <h4 className="text-[var(--color-ink)] font-medium">
                        {p.title}
                      </h4>
                    </div>
                    <p className="type-body text-[var(--color-ink-3)] ml-7">
                      {p.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
