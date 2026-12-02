/** Wordmark glyph: a compass grid with a single plotted point. */
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
      <line x1="16" y1="6" x2="16" y2="26" stroke="var(--ink)" strokeWidth="1.2" opacity="0.35" />
      <line x1="6" y1="16" x2="26" y2="16" stroke="var(--ink)" strokeWidth="1.2" opacity="0.35" />
      <circle cx="11" cy="20.5" r="3.6" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.6" />
    </svg>
  );
}
