"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { GlowField } from "./GlowField";
import { PROJECTS, type Project, type Accent } from "@/lib/projects";

/**
 * Showcase — the centerpiece of Sem's portfolio.
 *
 * This is the deliberate "different view" from Ali's flagship: instead
 * of one editorial-scroll case study at a time, the work is a bento
 * grid up top, so a client can scan six projects in a glance.
 *
 *   ┌───────────────────────────┬───────────────────────┐
 *   │                           │                       │
 *   │         FEATURED          │         CARD          │
 *   │                           │                       │
 *   ├───────────────────────────┼───────────────────────┤
 *   │           CARD            │      FEATURED         │
 *   │                           │                       │
 *   ├─────────────┬─────────────┼───────────────────────┤
 *   │     CARD    │     CARD    │         CARD          │
 *   └─────────────┴─────────────┴───────────────────────┘
 */

const ACCENT_RGB: Record<Accent, string> = {
  blue: "10, 132, 255",
  violet: "191, 90, 242",
  teal: "48, 209, 88",
  amber: "255, 159, 10",
};

function trackPointer(
  e: React.PointerEvent<HTMLElement>
) {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  target.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function ProjectCard({
  project,
  span,
}: {
  project: Project;
  /** Tailwind grid-column class. */
  span: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rgb = ACCENT_RGB[project.accent];

  return (
    <motion.a
      ref={ref}
      href={`#${project.slug}`}
      onPointerMove={trackPointer}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
      className={`card hover-glow relative overflow-hidden no-underline text-[var(--color-ink)] ${span}`}
      style={
        {
          minHeight: project.featured ? 460 : 320,
          // Local accent for the glow
          background:
            "linear-gradient(180deg, var(--color-surface) 0%, #050608 100%)",
        } as React.CSSProperties
      }
    >
      {/* Accent glow swelling from one corner */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 90% 0%, rgba(${rgb}, 0.18), transparent 55%)`,
        }}
      />

      {/* Browser-chrome-style "preview" frame */}
      <div className="relative p-7 md:p-10 flex flex-col h-full">
        {/* Top — tag row */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <span
              className="size-2.5 rounded-full"
              style={{
                background: `rgb(${rgb})`,
                boxShadow: `0 0 12px rgba(${rgb}, 0.55)`,
              }}
            />
            <span className="type-mono text-[var(--color-ink-3)]">
              {project.client}
            </span>
          </div>
          <ArrowUpRight
            size={20}
            strokeWidth={1.5}
            className="text-[var(--color-ink-3)] group-hover:text-[var(--color-ink)] transition-colors"
          />
        </div>

        {/* Mock product preview — synthetic browser pane */}
        {project.featured && (
          <div
            aria-hidden
            className="relative rounded-xl overflow-hidden mb-8 flex-1 min-h-[200px]"
            style={{
              border: "1px solid var(--color-line-2)",
              background: `
                linear-gradient(180deg, rgba(${rgb}, 0.08) 0%, transparent 60%),
                linear-gradient(180deg, #0d0d10 0%, #050507 100%)
              `,
              boxShadow: `0 18px 60px rgba(${rgb}, 0.12), inset 0 1px 0 rgba(255,255,255,0.04)`,
            }}
          >
            {/* Window chrome */}
            <div
              className="flex items-center gap-1.5 px-4 py-2.5 border-b"
              style={{ borderColor: "var(--color-line)" }}
            >
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <div
                className="ml-3 px-3 py-1 rounded-md type-mono text-[10px] text-[var(--color-ink-3)] flex-1 max-w-[260px]"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid var(--color-line)",
                }}
              >
                {project.slug}.codewithali.com
              </div>
            </div>
            {/* Synthetic UI rows — no images, all CSS */}
            <div className="px-6 py-6 space-y-3.5">
              <div
                className="h-3 rounded-md w-1/3"
                style={{ background: `rgba(${rgb}, 0.55)` }}
              />
              <div className="h-2 rounded-md w-2/3 bg-white/10" />
              <div className="h-2 rounded-md w-1/2 bg-white/10" />
              <div className="grid grid-cols-3 gap-3 pt-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg h-16"
                    style={{
                      background: `linear-gradient(180deg, rgba(${rgb}, ${i === 2 ? 0.22 : 0.08}) 0%, rgba(255,255,255,0.02) 100%)`,
                      border: "1px solid var(--color-line)",
                    }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div
                  className="h-20 rounded-lg"
                  style={{
                    background: `linear-gradient(135deg, rgba(${rgb}, 0.18) 0%, transparent 100%)`,
                    border: "1px solid var(--color-line)",
                  }}
                />
                <div
                  className="h-20 rounded-lg"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid var(--color-line)",
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Bottom — text */}
        <div className={project.featured ? "" : "mt-auto"}>
          <div className="flex items-baseline gap-3 mb-2">
            <h3 className="type-display-md text-[var(--color-ink)] leading-tight">
              {project.name}
            </h3>
            <span className="type-mono text-[var(--color-ink-3)]">
              · {project.year}
            </span>
          </div>
          <p
            className="text-[var(--color-ink-3)] type-mono mb-4"
            style={{ letterSpacing: "0.18em", textTransform: "uppercase" }}
          >
            {project.kind}
          </p>
          <p
            className={`text-[var(--color-ink-2)] mb-5 ${project.featured ? "type-body-lg max-w-[52ch]" : "type-body"}`}
          >
            {project.blurb}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-md type-mono text-[var(--color-ink-3)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid var(--color-line)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export function Showcase() {
  const [hero1, hero2, ...rest] = PROJECTS;

  return (
    <section id="work" className="relative py-24 md:py-36 overflow-hidden">
      {/* Glow under the showcase header */}
      <GlowField
        color="blue"
        position="50% 0%"
        size="50% 35%"
        intensity={0.1}
      />

      <div className="container-page relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-end justify-between gap-8 mb-14 flex-wrap"
        >
          <div>
            <div className="type-eyebrow mb-4">Selected work</div>
            <h2 className="type-display-lg text-[var(--color-ink)] max-w-[18ch]">
              Six recent things, all alive in production.
            </h2>
          </div>
          <p className="type-body-lg text-[var(--color-ink-2)] max-w-[42ch]">
            CodeWithAli flagship products and confidential client work,
            ordered by ship date. Every one is something I wrote, not
            something I templated.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Row 1 — feature wide left, single right */}
          <ProjectCard project={hero1} span="md:col-span-2" />
          <ProjectCard project={rest[2]} span="md:col-span-1" />

          {/* Row 2 — single left, feature wide right */}
          <ProjectCard project={rest[0]} span="md:col-span-1" />
          <ProjectCard project={hero2} span="md:col-span-2" />

          {/* Row 3 — three even */}
          <ProjectCard project={rest[1]} span="md:col-span-1" />
          <ProjectCard project={rest[3]} span="md:col-span-2" />
        </div>
      </div>
    </section>
  );
}
