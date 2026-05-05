/**
 * Projects shown in the Showcase grid.
 *
 * Sem works under the CodeWithAli umbrella, so the work shown
 * here is CodeWithAli client work + flagship products. Add to
 * this list as new client deliverables ship.
 */

export type Accent = "blue" | "violet" | "teal" | "amber";

export interface Project {
  slug: string;
  name: string;
  client: string;       // "CodeWithAli · Flagship", or the client name
  kind: string;         // "Financial app", "Operations platform", etc.
  blurb: string;        // 1-sentence pitch
  year: string;
  stack: string[];
  accent: Accent;
  /** A featured project gets the wide bento cell. */
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "simplicity",
    name: "Simplicity",
    client: "CodeWithAli · Flagship",
    kind: "Personal finance, reimagined",
    blurb:
      "A consumer-grade money app that consolidates accounts, budgets, and goals into a single calm dashboard. Apple-precision UI, real-time data.",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Postgres", "Tailwind"],
    accent: "blue",
    featured: true,
  },
  {
    slug: "sovereign",
    name: "Sovereign",
    client: "CodeWithAli · Internal",
    kind: "Operator console",
    blurb:
      "Bento-style dashboard that runs the company — finance, ops, and pipeline on one pane.",
    year: "2026",
    stack: ["Next.js", "Recharts", "Server Actions"],
    accent: "teal",
  },
  {
    slug: "takeover",
    name: "Takeover",
    client: "CodeWithAli · Flagship",
    kind: "Operations & automation desktop",
    blurb:
      "Native command deck for running a small business — meetings, voice, automations, and a reasoning agent baked in.",
    year: "2026",
    stack: ["Tauri", "Rust", "React", "Voice"],
    accent: "violet",
    featured: true,
  },
  {
    slug: "axon",
    name: "Axon",
    client: "Client · Confidential",
    kind: "AI-assistant integration",
    blurb:
      "Embedded chat agent for an enterprise SaaS — context-aware, voice-first, and tied into the customer's CRM.",
    year: "2025",
    stack: ["TypeScript", "OpenAI", "Realtime"],
    accent: "blue",
  },
  {
    slug: "atlas",
    name: "Atlas",
    client: "Client · Hospitality",
    kind: "Booking platform",
    blurb:
      "End-to-end reservations and rooming — admin tools for staff, a calm guest-facing booking flow.",
    year: "2025",
    stack: ["Next.js", "Stripe", "Resend"],
    accent: "amber",
  },
  {
    slug: "orion",
    name: "Orion",
    client: "Client · Studio brand",
    kind: "Brand site & CMS",
    blurb:
      "Content-managed studio site with an editorial scroll, custom motion, and a CMS the team actually uses.",
    year: "2025",
    stack: ["Astro", "Sanity", "Motion"],
    accent: "teal",
  },
];

export const STATS = [
  { value: "40+", label: "Shipped projects" },
  { value: "12", label: "Active clients" },
  { value: "99.9%", label: "Uptime, last 12 mo" },
  { value: "< 2 wk", label: "Avg time to first demo" },
];

export const CAPABILITIES = [
  {
    title: "Web apps",
    body:
      "Production-grade Next.js builds — auth, data, payments, dashboards. The full stack, on one engineer.",
    items: ["Next.js · React", "Postgres · Drizzle", "Stripe · Auth", "Vercel · Cloudflare"],
  },
  {
    title: "Brand sites",
    body:
      "Marketing sites that read like editorial — animated, fast, CMS-backed for non-technical teams.",
    items: ["Astro · Next", "Sanity · Contentful", "Framer Motion", "Lighthouse 95+"],
  },
  {
    title: "Integrations",
    body:
      "Pulling APIs together until the seams disappear — webhooks, queues, retries, observability.",
    items: ["REST · GraphQL", "Webhooks · Queues", "Stripe · Twilio", "OpenAI · Realtime"],
  },
];
