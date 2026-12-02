import type { Likert } from '@/lib/data/types';
import { likertLabel } from '@/lib/labels';

/**
 * A five-step scale with the chosen position filled. Neutral ink — agreement is
 * not "good" and disagreement is not "bad", so no green/red.
 */
export function StanceScale({ value, size = 'sm' }: { value: Likert; size?: 'sm' | 'md' }) {
  const d = size === 'md' ? 'h-2.5 w-2.5' : 'h-2 w-2';
  return (
    <span className="inline-flex items-center gap-[3px]" aria-hidden>
      {([-2, -1, 0, 1, 2] as Likert[]).map((step) => (
        <span
          key={step}
          className={`${d} rounded-full ${step === value ? 'bg-ink' : 'bg-line-2'} ${step === 0 ? 'opacity-90' : ''}`}
        />
      ))}
    </span>
  );
}

export function StanceLabel({ value, className = '' }: { value: Likert | null | undefined; className?: string }) {
  if (value === null || value === undefined) {
    return <span className={`text-sm text-ink-3 ${className}`}>No clear position</span>;
  }
  return (
    <span className={`inline-flex items-center gap-2 text-sm ${className}`}>
      <StanceScale value={value} />
      <span className="font-medium text-ink">{likertLabel(value)}</span>
    </span>
  );
}
