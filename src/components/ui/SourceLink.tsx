import { ArrowUpRight } from 'lucide-react';
import type { Source } from '@/lib/data/types';

export function SourceLink({ source, className = '' }: { source: Source; className?: string }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-start gap-1 text-[0.8125rem] leading-snug text-ink-2 underline decoration-line-2 underline-offset-[3px] hover:text-ink hover:decoration-ink-3 ${className}`}
    >
      <span>{source.label}</span>
      <ArrowUpRight size={13} className="mt-[3px] shrink-0 opacity-60 group-hover:opacity-100" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
