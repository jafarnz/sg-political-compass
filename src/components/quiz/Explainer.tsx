'use client';

import { useId, useState } from 'react';
import { Lock } from 'lucide-react';
import type { Likert, Question } from '@/lib/data/types';
import { SourceLink } from '@/components/ui/SourceLink';
import { PartyStances } from './PartyStances';

type Tab = 'background' | 'debate' | 'parties';

export function Arguments({ question }: { question: Question }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {(
        [
          ['Why some agree', question.forArgs],
          ['Why some disagree', question.againstArgs],
        ] as const
      ).map(([title, items]) => (
        <div key={title}>
          <h4 className="text-sm font-semibold text-ink">{title}</h4>
          <ul className="mt-2 space-y-2">
            {items.map((a) => (
              <li key={a} className="relative pl-4 text-[0.9375rem] leading-relaxed text-ink-2">
                <span aria-hidden className="absolute left-0 top-[0.7em] h-1 w-1 rounded-full bg-ink-3" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Background({ question }: { question: Question }) {
  return (
    <div>
      <p className="text-[0.9375rem] leading-relaxed text-ink-2">{question.background}</p>
      {question.sources.length > 0 && (
        <div className="mt-4 flex flex-col gap-1.5">
          <p className="eyebrow">Sources</p>
          {question.sources.map((s) => (
            <SourceLink key={s.url} source={s} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Explainer({ question, answer }: { question: Question; answer: Likert | null | undefined }) {
  const [tab, setTab] = useState<Tab>('background');
  const baseId = useId();
  const answered = answer !== undefined;
  const tabs: { id: Tab; label: string; short?: string; locked?: boolean }[] = [
    { id: 'background', label: 'Background' },
    { id: 'debate', label: 'The debate' },
    { id: 'parties', label: 'Where parties stand', short: 'Parties', locked: !answered },
  ];

  return (
    <section aria-label="Explainer" className="card overflow-hidden">
      <div role="tablist" aria-label="Explainer sections" className="flex gap-1 overflow-x-auto border-b border-line px-2 pt-2">
        {tabs.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => setTab(t.id)}
              className={`-mb-px inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 pb-2.5 pt-2 text-sm font-medium transition-colors ${
                selected ? 'border-ink text-ink' : 'border-transparent text-ink-2 hover:text-ink'
              }`}
            >
              {t.short ? (
                <>
                  <span className="sm:hidden">{t.short}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </>
              ) : (
                t.label
              )}
              {t.locked && <Lock size={13} aria-label="locked until you answer" />}
            </button>
          );
        })}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${tab}`} className="p-5 sm:p-6">
        {tab === 'background' && <Background question={question} />}
        {tab === 'debate' && <Arguments question={question} />}
        {tab === 'parties' &&
          (answered ? (
            <PartyStances question={question} user={answer} />
          ) : (
            <p className="text-[0.9375rem] text-ink-2">
              Answer first — party positions are hidden until then so they don’t sway you. You can also skip the statement
              to see them.
            </p>
          ))}
      </div>
    </section>
  );
}
