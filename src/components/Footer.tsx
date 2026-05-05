/**
 * Footer — single quiet strip.
 */
export function Footer() {
  return (
    <footer
      className="border-t py-10"
      style={{ borderColor: "var(--color-line)" }}
    >
      <div className="container-page flex items-center justify-between flex-wrap gap-4">
        <div className="type-mono text-[var(--color-ink-3)]">
          © {new Date().getFullYear()} Sem Seem · CodeWithAli
        </div>
        <a
          href="https://codewithali.com"
          target="_blank"
          rel="noopener noreferrer"
          className="type-mono text-[var(--color-ink-3)] hover:text-[var(--color-ink)] transition-colors no-underline"
        >
          codewithali.com ↗
        </a>
      </div>
    </footer>
  );
}
