"use client";

/**
 * GlowField — a positionable radial-gradient "glow spot" that lives
 * behind a section. Same visual vocabulary as Ali's flagship hero
 * (radial blue gradient on a black canvas), generalized so any
 * section can drop one in.
 *
 * Pass `color` to use one of the design tokens, or `customColor`
 * to use any "r, g, b" string. `position` controls where the center sits.
 */

interface GlowFieldProps {
  color?: "blue" | "violet" | "teal" | "amber";
  /** "r, g, b" — e.g. "255, 100, 50". Overrides `color`. */
  customColor?: string;
  /** Origin of the glow as percent. e.g. "50% 0%" = top center. */
  position?: string;
  /** Width × height of the ellipse, percent. */
  size?: string;
  /** Center opacity, 0–1. */
  intensity?: number;
  className?: string;
}

const COLOR_RGB: Record<NonNullable<GlowFieldProps["color"]>, string> = {
  blue: "10, 132, 255",
  violet: "191, 90, 242",
  teal: "48, 209, 88",
  amber: "255, 159, 10",
};

export function GlowField({
  color = "blue",
  customColor,
  position = "50% 0%",
  size = "60% 40%",
  intensity = 0.18,
  className = "",
}: GlowFieldProps) {
  const rgb = customColor ?? COLOR_RGB[color];
  const inner = intensity;
  const mid = intensity * 0.22;

  const gradient = `radial-gradient(ellipse ${size} at ${position}, rgba(${rgb}, ${inner}) 0%, rgba(${rgb}, ${mid}) 40%, transparent 70%)`;

  return (
    <div
      aria-hidden
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ background: gradient }}
    />
  );
}
