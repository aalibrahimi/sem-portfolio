"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail, Github, Linkedin } from "lucide-react";
import { GlowField } from "./GlowField";

/**
 * Contact — closing CTA. Different "view" from Ali's: a single
 * centered statement with a glow halo and three quiet contact rows.
 */

const APPLE_EASE = [0.32, 0.72, 0, 1] as const;

const LINKS = [
  { label: "sem@codewithali.com", href: "mailto:sem@codewithali.com", Icon: Mail },
  { label: "github.com/semseem", href: "https://github.com/semseem", Icon: Github },
  { label: "linkedin.com/in/semseem", href: "https://linkedin.com/in/semseem", Icon: Linkedin },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 md:py-44 overflow-hidden border-t border-[var(--color-line)]"
    >
      <GlowField
        color="blue"
        position="50% 50%"
        size="80% 80%"
        intensity={0.18}
      />

      <div className="container-page relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: APPLE_EASE }}
        >
          <div className="type-eyebrow mb-6 flex items-center justify-center gap-2.5">
            <span className="pulse-blue" />
            <span>Available · Q3 2026</span>
          </div>

          <h2 className="type-display-xl text-[var(--color-ink)] mb-10">
            Let's build
            <br />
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
              something good.
            </span>
          </h2>

          <p className="type-body-lg text-[var(--color-ink-2)] max-w-[44ch] mx-auto mb-12">
            New project, second opinion, or a coffee about web work.
            All three land in the same inbox.
          </p>

          <a
            href="mailto:sem@codewithali.com"
            className="btn btn-primary text-base"
          >
            sem@codewithali.com
            <ArrowUpRight size={18} strokeWidth={2.2} />
          </a>

          {/* Quiet contact strip */}
          <div className="mt-16 flex items-center justify-center gap-8 flex-wrap">
            {LINKS.map(({ label, href, Icon }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-2 type-mono text-[var(--color-ink-3)] hover:text-[var(--color-ink)] transition-colors no-underline"
              >
                <Icon size={14} strokeWidth={1.5} />
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
