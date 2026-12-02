'use client';

import type { Likert } from '@/lib/data/types';
import { LIKERT } from '@/lib/labels';

const SIZES: Record<number, number> = { [-2]: 46, [-1]: 38, 0: 30, 1: 38, 2: 46 };

/**
 * Five circles, larger at the extremes, read left (disagree) to right (agree).
 * Implemented as a radio group; number keys 1–5 also work (handled by the quiz).
 */
export function LikertScale({
  value,
  onChange,
  labelledBy,
}: {
  value: Likert | null | undefined;
  /** `explore` = arrow-key movement within the scale, which should not auto-advance. */
  onChange: (v: Likert, explore?: boolean) => void;
  labelledBy: string;
}) {
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const current = value ?? 0;
    const next = Math.max(-2, Math.min(2, current + (e.key === 'ArrowRight' ? 1 : -1))) as Likert;
    onChange(next, true);
    const el = (e.currentTarget.querySelector(`[data-value="${next}"]`) as HTMLButtonElement | null) ?? null;
    el?.focus();
  };

  return (
    <div>
      <div
        role="radiogroup"
        aria-labelledby={labelledBy}
        onKeyDown={onKeyDown}
        className="grid grid-cols-5 items-start gap-1 sm:gap-3"
      >
        {LIKERT.map((opt, i) => {
          const selected = value === opt.value;
          const s = SIZES[opt.value];
          const tabbable = value === null || value === undefined ? opt.value === 0 : selected;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              data-value={opt.value}
              tabIndex={tabbable ? 0 : -1}
              onClick={() => onChange(opt.value)}
              className="group flex flex-col items-center gap-2.5 rounded-xl px-1 py-3 transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
            >
              <span className="flex h-12 items-center justify-center">
                <span
                  className={`flex items-center justify-center rounded-full border-2 transition-all duration-150 ${
                    selected ? 'border-ink bg-ink' : 'border-line-2 bg-surface group-hover:border-ink-3'
                  }`}
                  style={{ width: s, height: s }}
                >
                  {selected && (
                    <svg viewBox="0 0 16 16" className="h-4 w-4 text-page" aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              </span>
              <span
                className={`text-center text-[0.75rem] leading-tight sm:text-[0.8125rem] ${
                  selected ? 'font-semibold text-ink' : 'text-ink-2'
                }`}
              >
                {opt.label}
              </span>
              <kbd className="hidden rounded border border-line px-1.5 font-sans text-[0.6875rem] text-ink-3 lg:inline">{i + 1}</kbd>
            </button>
          );
        })}
      </div>
    </div>
  );
}
