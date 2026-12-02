'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { questions } from '@/lib/data/questions';
import { topics } from '@/lib/data/topics';
import type { Likert, Question } from '@/lib/data/types';
import type { Responses } from '@/lib/scoring';
import { AXIS_META, likertLabel, pastTense, pushPhrase } from '@/lib/labels';
import { StanceScale } from '@/components/ui/Stance';
import { PartyStances } from '@/components/quiz/PartyStances';
import { Arguments, Background } from '@/components/quiz/Explainer';
import { SectionHeader } from './SectionHeader';
import { OPEN_EVENT } from './openAnswer';

function meaning(q: Question, a: Likert | null): string {
  if (a === null) return 'You skipped this statement, so it does not affect your results.';
  if (a === 0) {
    return q.axis
      ? `You were neutral, which pulls you towards the centre of the ${AXIS_META[q.axis].name.toLowerCase()} axis.`
      : 'You were neutral. This statement is not on the compass axes; it only counts towards your party and politician matches.';
  }
  const lean = a > 0 ? q.agreeMeans : q.disagreeMeans;
  if (!q.axis) {
    return `You ${pastTense(a)} — ${lean}. This statement is not on the compass axes; it counts towards your party and politician matches only.`;
  }
  return `You ${pastTense(a)} — ${lean}. On the ${AXIS_META[q.axis].name.toLowerCase()} axis, this moved you ${pushPhrase(q.axis, a * q.dir)}.`;
}

function AnswerItem({
  q,
  a,
  important,
  open,
  onToggle,
}: {
  q: Question;
  a: Likert | null;
  important: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `panel-${q.id}`;
  return (
    <li id={`q-${q.id}`} className="scroll-mt-28 border-t border-line first:border-t-0">
      <h4>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-start gap-4 px-4 py-4 text-left transition-colors hover:bg-surface-2/60 sm:px-5"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[0.9875rem] leading-snug text-ink">{q.statement}</span>
            <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-ink-3">
              {a === null ? (
                <span>Skipped</span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <StanceScale value={a} />
                  <span className="font-medium text-ink-2">You: {likertLabel(a)}</span>
                </span>
              )}
              {important && (
                <span className="inline-flex items-center gap-1 font-medium text-ink-2">
                  <Star size={12} fill="currentColor" aria-hidden /> Counts double
                </span>
              )}
              {!q.axis && <span>Matching only</span>}
            </span>
          </span>
          <ChevronDown size={18} className={`mt-1 shrink-0 text-ink-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h4>
      {open && (
        <div id={panelId} className="grid grid-cols-1 gap-7 px-4 pb-6 sm:px-5">
          <p className="rounded-xl bg-surface-2 px-4 py-3 text-[0.9375rem] leading-relaxed text-ink">{meaning(q, a)}</p>
          <div>
            <p className="eyebrow">Where the parties stand</p>
            <div className="mt-1">
              <PartyStances question={q} user={a} />
            </div>
          </div>
          <div>
            <p className="eyebrow">Background</p>
            <div className="mt-2">
              <Background question={q} />
            </div>
          </div>
          <div>
            <p className="eyebrow">The debate</p>
            <div className="mt-3">
              <Arguments question={q} />
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

export function AnswersSection({ r }: { r: Responses }) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setOpen((prev) => new Set(prev).add(id));
      requestAnimationFrame(() => {
        const el = document.getElementById(`q-${id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        (el?.querySelector('button') as HTMLButtonElement | null)?.focus({ preventScroll: true });
      });
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allOpen = open.size === questions.length;

  return (
    <section aria-labelledby="answers" className="scroll-mt-24">
      <SectionHeader id="answers" eyebrow="7 · Every answer, explained" title="Your answers, side by side with the parties">
        Open any statement to see what your answer means for your position, every party’s stance with sources, and the
        arguments on both sides.
      </SectionHeader>
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(questions.map((q) => q.id)))}
          className="btn btn-ghost text-sm"
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-6">
        {topics.map((t) => {
          const qs = questions.filter((q) => q.topic === t.id);
          return (
            <div key={t.id} className="card overflow-hidden">
              <h3 className="border-b border-line bg-surface-2/50 px-4 py-3 text-sm font-semibold text-ink sm:px-5">{t.label}</h3>
              <ul>
                {qs.map((q) => (
                  <AnswerItem
                    key={q.id}
                    q={q}
                    a={r.answers[q.id] ?? null}
                    important={!!r.important[q.id]}
                    open={open.has(q.id)}
                    onToggle={() => toggle(q.id)}
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
