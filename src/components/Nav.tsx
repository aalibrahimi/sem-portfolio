"use client";

import { useEffect, useState } from "react";

/**
 * Nav — sticky top bar. Becomes glassy after scroll.
 * Same pattern as Ali's flagship; sized down for the dev portfolio.
 */

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      style={{
        background: scrolled ? "rgba(0,0,0,0.6)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(140%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(140%)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--color-line)"
          : "1px solid transparent",
      }}
    >
      <div className="container-page flex items-center justify-between h-[64px]">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[var(--color-ink)] no-underline"
        >
          <span
            className="inline-block size-2 rounded-full"
            style={{
              background: "var(--color-accent)",
              boxShadow: "0 0 12px rgba(10,132,255,0.55)",
            }}
          />
          <span className="font-medium tracking-tight">Sem</span>
          <span className="type-mono text-[var(--color-ink-3)] hidden sm:inline">
            · CodeWithAli
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] text-[var(--color-ink-2)] hover:text-[var(--color-ink)] transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary py-2 px-4 text-[14px]">
          Get in touch
        </a>
      </div>
    </header>
  );
}
