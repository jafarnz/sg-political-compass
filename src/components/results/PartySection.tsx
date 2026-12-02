'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MIN_COMPARED, sideOf, type MatchDetail, type PartyMatch } from '@/lib/scoring';
import { likertLabel } from '@/lib/labels';
import { PartyBadge, partyColor } from '@/components/ui/party';
import { SectionHeader } from './SectionHeader';
import { openAnswer } from './openAnswer';

export function agreements(details: MatchDetail[], n = 3) {
  return details
    .filter((d) => d.user !== 0 && sideOf(d.user) === sideOf(d.other))
    .sort((a, b) => b.agreement * b.weight - a.agreement * a.weight || Math.abs(b.user) - Math.abs(a.user))
    .slice(0, n);
}

export function disagreements(details: MatchDetail[], n = 3) {
  return details
    .filter((d) => sideOf(d.user) !== 0 && sideOf(d.other) !== 0 && sideOf(d.user) !== sideOf(d.other))
    .sort((a, b) => a.agreement - b.agreement || b.weight - a.weight)
    .slice(0, n);
}

export function DetailList({ items, who }: { items: MatchDetail[]; who: string }) {
  if (!items.length) return <p className="mt-2 text-sm text-ink-3">None.</p>;
  return (
    <ul className="mt-1">
      {items.map((d) => (
        <li key={d.question.id} className="border-t border-line py-3 first:border-t-0">
          <a
            href={`#q-${d.question.id}`}
            onClick={(e) => {
              e.preventDefault();
              openAnswer(d.question.id);
            }}
            className="text-[0.9375rem] leading-snug text-ink hover:underline hover:decoration-line-2 hover:underline-offset-4"
          >
            {d.question.statement}
          </a>
          <p className="mt-1 text-[0.8125rem] text-ink-3">
            You: <span className="font-medium text-ink-2">{likertLabel(d.user)}</span> · {who}:{' '}
            <span className="font-medium text-ink-2">{likertLabel(d.other)}</span>
            {d.origin === 'record' && <span className="ml-1.5 rounded bg-surface-2 px-1.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide">On record</span>}
          </p>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-2">{d.note}</p>
        </li>
      ))}
    </ul>
  );
}

export function MatchBar({ pct, color, label }: { pct: number; color: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-surface-3"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={label}
      >
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="tabular w-11 text-right text-lg font-semibold text-ink">{pct}%</span>
    </div>
  );
}

function PartyRow({ m, rank }: { m: PartyMatch; rank: number }) {
  const [open, setOpen] = useState(rank === 0);
  const agree = agreements(m.details);
  const differ = disagreements(m.details);
  return (
    <li className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-surface-2/60 sm:p-5"
      >
        <PartyBadge party={m.party} size={44} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="font-semibold text-ink">
              {m.party.name} <span className="font-normal text-ink-3">({m.party.short})</span>
            </p>
            <p className="text-[0.8125rem] text-ink-3">
              Same side on {m.agree} · opposite on {m.disagree} · of {m.compared} compared
            </p>
          </div>
          <div className="mt-2">
            <MatchBar pct={m.pct} color={partyColor(m.party.id)} label={`Agreement with ${m.party.short}`} />
          </div>
        </div>
        <ChevronDown size={18} className={`shrink-0 text-ink-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <div className="grid grid-cols-1 gap-6 border-t border-line p-4 sm:p-5 md:grid-cols-2">
          <div>
            <p className="eyebrow">Where you agree most</p>
            <DetailList items={agree} who={m.party.short} />
          </div>
          <div>
            <p className="eyebrow">Where you differ most</p>
            <DetailList items={differ} who={m.party.short} />
          </div>
        </div>
      )}
    </li>
  );
}

export function PartySection({ matches }: { matches: PartyMatch[] }) {
  const main = matches.filter((m) => m.party.tier === 'main');
  const others = matches.filter((m) => m.party.tier === 'other' && m.compared >= MIN_COMPARED);
  const thin = matches.filter((m) => m.party.tier === 'other' && m.compared < MIN_COMPARED);
  return (
    <section aria-labelledby="parties" className="scroll-mt-24">
      <SectionHeader id="parties" eyebrow="3 · Parties" title="How much you agree with each party">
        Agreement is measured statement by statement: an identical answer scores 100%, opposite extremes score 0%, and
        statements you flagged as important count double. Statements you skipped, or where a party has no public position,
        are left out.
      </SectionHeader>
      <ol className="mt-8 grid grid-cols-1 gap-3">
        {main.map((m, i) => (
          <PartyRow key={m.party.id} m={m} rank={i} />
        ))}
      </ol>
      {others.length > 0 && (
        <>
          <h3 className="mt-10 font-semibold text-ink">Smaller parties</h3>
          <p className="mt-1 max-w-3xl text-[0.9375rem] text-ink-2">
            These parties published positions on fewer of our statements, so their scores rest on less evidence.
          </p>
          <ol className="mt-4 grid grid-cols-1 gap-3">
            {others.map((m, i) => (
              <PartyRow key={m.party.id} m={m} rank={i + 99} />
            ))}
          </ol>
        </>
      )}
      {thin.length > 0 && (
        <p className="mt-4 text-sm text-ink-3">
          Not enough overlap to compare: {thin.map((m) => `${m.party.name} (${m.compared} statement${m.compared === 1 ? '' : 's'})`).join(', ')}.
        </p>
      )}
    </section>
  );
}
