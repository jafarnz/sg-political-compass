'use client';

import { useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { mainParties } from '@/lib/data/parties';
import { MIN_COMPARED, sideOf, type PoliticianMatch } from '@/lib/scoring';
import { likertLabel } from '@/lib/labels';
import { PoliticianPhoto } from '@/components/ui/PoliticianPhoto';
import { PartySwatch, partyColor } from '@/components/ui/party';
import { SourceLink } from '@/components/ui/SourceLink';
import { SectionHeader } from './SectionHeader';
import { MatchBar, agreements, disagreements, DetailList } from './PartySection';
import { AnswerLink } from './AnswerLink';

function RecordList({ m }: { m: PoliticianMatch }) {
  const records = m.details.filter((d) => d.origin === 'record');
  if (!records.length) {
    return (
      <p className="text-sm text-ink-3">
        We compared you using {m.party.short}’s positions — we have no personal record of theirs on the statements you answered.
      </p>
    );
  }
  return (
    <ul>
      {records.map((d) => {
        const same = sideOf(d.user) === sideOf(d.other);
        const rec = m.politician.records.find((r) => r.questionId === d.question.id)!;
        return (
          <li key={d.question.id} className="flex gap-3 border-t border-line py-3 first:border-t-0">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${same ? 'bg-ink text-page' : 'border border-line-2 text-ink-2'}`}
              aria-label={same ? 'You agree' : 'You differ'}
            >
              {same ? <Check size={12} aria-hidden /> : <X size={12} aria-hidden />}
            </span>
            <div className="min-w-0">
              <AnswerLink
                id={d.question.id}
                className="text-[0.9375rem] leading-snug text-ink hover:underline hover:decoration-line-2 hover:underline-offset-4"
              >
                {d.question.statement}
              </AnswerLink>
              <p className="mt-1 text-[0.8125rem] text-ink-2">{rec.note}</p>
              <p className="mt-1 text-[0.8125rem] text-ink-3">
                You: {likertLabel(d.user)} · {m.politician.name}: {likertLabel(d.other)}
              </p>
              <SourceLink source={rec.src} className="mt-1" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function TopPolitician({ m }: { m: PoliticianMatch }) {
  return (
    <article className="card grid grid-cols-1 gap-6 p-5 sm:p-7 md:grid-cols-[auto_minmax(0,1fr)]">
      <div className="flex items-start gap-5 md:block">
        <PoliticianPhoto politician={m.politician} size={128} shape="portrait" priority />
      </div>
      <div className="min-w-0">
        <p className="eyebrow">Closest to you</p>
        <h3 className="display mt-2 text-3xl">{m.politician.name}</h3>
        <p className="mt-1 flex items-center gap-2 text-[0.9375rem] text-ink-2">
          <PartySwatch id={m.party.id} />
          {m.party.name} · {m.politician.role}
        </p>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-2">{m.politician.bio}</p>
        <div className="mt-4 max-w-md">
          <MatchBar pct={m.pct} color={partyColor(m.party.id)} label={`Agreement with ${m.politician.name}`} />
          <p className="mt-1 text-[0.8125rem] text-ink-3">
            Compared on {m.compared} statements, {m.recordsCompared} of them from their own record.
          </p>
        </div>
        <div className="mt-6">
          <p className="eyebrow">On the record</p>
          <div className="mt-1">
            <RecordList m={m} />
          </div>
        </div>
      </div>
    </article>
  );
}

function PoliticianCard({ m, caption }: { m: PoliticianMatch; caption?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="card flex flex-col p-4">
      {caption && <p className="eyebrow mb-3">{caption}</p>}
      <div className="flex items-center gap-3">
        <PoliticianPhoto politician={m.politician} size={52} />
        <div className="min-w-0">
          <p className="truncate font-semibold text-ink">{m.politician.name}</p>
          <p className="truncate text-[0.8125rem] text-ink-3">
            {m.party.short} · {m.politician.role}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <MatchBar pct={m.pct} color={partyColor(m.party.id)} label={`Agreement with ${m.politician.name}`} />
      </div>
      <p className="mt-1 text-[0.75rem] text-ink-3">
        {m.recordsCompared > 0 ? `${m.recordsCompared} from their own record` : `Based on ${m.party.short}’s positions`} · {m.compared} compared
      </p>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-3 inline-flex items-center gap-1 self-start text-[0.8125rem] font-medium text-ink-2 hover:text-ink"
      >
        <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
        {open ? 'Hide details' : 'Where you agree and differ'}
      </button>
      {open && (
        <div className="mt-3 space-y-4 border-t border-line pt-3">
          <div>
            <p className="eyebrow">Agree</p>
            <DetailList items={agreements(m.details, 2)} who={m.politician.name} />
          </div>
          <div>
            <p className="eyebrow">Differ</p>
            <DetailList items={disagreements(m.details, 2)} who={m.politician.name} />
          </div>
        </div>
      )}
    </li>
  );
}

export function PoliticianSection({ matches }: { matches: PoliticianMatch[] }) {
  const [showAll, setShowAll] = useState(false);
  const eligible = matches.filter((m) => m.compared >= MIN_COMPARED);
  if (!eligible.length) return null;
  const top = eligible[0];
  const perParty = mainParties
    .map((p) => eligible.find((m) => m.party.id === p.id))
    .filter((m): m is PoliticianMatch => !!m && m.politician.id !== top.politician.id);
  const rest = eligible.filter((m) => m.politician.id !== top.politician.id);

  return (
    <section aria-labelledby="politicians" className="scroll-mt-24">
      <SectionHeader id="politicians" eyebrow="4 · Politicians" title="The politicians closest to your views">
        Where a politician has personally voted, spoken or campaigned on a statement, we use their own record (with a
        source). Otherwise we use their party’s position — in Singapore, MPs almost always vote with their party.
      </SectionHeader>

      <div className="mt-8">
        <TopPolitician m={top} />
      </div>

      {perParty.length > 0 && (
        <>
          <h3 className="mt-10 font-semibold text-ink">Your closest match in each party</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {perParty.map((m) => (
              <PoliticianCard key={m.politician.id} m={m} caption={m.party.short} />
            ))}
          </ul>
        </>
      )}

      <div className="mt-8">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="btn btn-secondary text-sm"
        >
          <ChevronDown size={16} className={`transition-transform ${showAll ? 'rotate-180' : ''}`} aria-hidden />
          {showAll ? 'Hide the full ranking' : `See all ${eligible.length} politicians ranked`}
        </button>
        {showAll && (
          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((m) => (
              <PoliticianCard key={m.politician.id} m={m} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
