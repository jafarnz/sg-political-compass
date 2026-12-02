'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { mainParties, otherParties } from '@/lib/data/parties';
import type { Likert, Question } from '@/lib/data/types';
import { PartySwatch } from '@/components/ui/party';
import { StanceLabel } from '@/components/ui/Stance';
import { SourceLink } from '@/components/ui/SourceLink';
import { sideOf } from '@/lib/scoring';

function Row({
  partyId,
  name,
  q,
  user,
}: {
  partyId: (typeof mainParties)[number]['id'];
  name: string;
  q: Question;
  user?: Likert | null;
}) {
  const s = q.stances[partyId];
  const same = user !== undefined && user !== null && s ? sideOf(user) === sideOf(s.v) : null;
  return (
    <li className="grid grid-cols-1 gap-1.5 border-t border-line py-3.5 first:border-t-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5">
      <div className="flex items-start justify-between gap-3 sm:block">
        <p className="flex items-center gap-2 font-semibold text-ink">
          <PartySwatch id={partyId} />
          {name}
        </p>
        <div className="sm:mt-1.5">
          <StanceLabel value={s?.v} />
        </div>
      </div>
      <div className="text-[0.9375rem] leading-relaxed text-ink-2">
        {s ? (
          <>
            <p>{s.note}</p>
            {s.src && <SourceLink source={s.src} className="mt-1.5" />}
          </>
        ) : (
          <p className="text-ink-3">We found no clear public position on this.</p>
        )}
        {same !== null && (
          <p className="mt-1.5 text-[0.8125rem] font-medium text-ink-3">{same ? 'Same side as you' : 'Different side from you'}</p>
        )}
      </div>
    </li>
  );
}

export function PartyStances({ question, user }: { question: Question; user?: Likert | null }) {
  const [showOthers, setShowOthers] = useState(false);
  const others = otherParties.filter((p) => question.stances[p.id]);
  return (
    <div>
      <ul>
        {mainParties.map((p) => (
          <Row key={p.id} partyId={p.id} name={p.short} q={question} user={user} />
        ))}
      </ul>
      {others.length > 0 && (
        <div className="mt-2 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => setShowOthers((v) => !v)}
            aria-expanded={showOthers}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink"
          >
            <ChevronDown size={16} className={`transition-transform ${showOthers ? 'rotate-180' : ''}`} aria-hidden />
            {showOthers ? 'Hide' : 'Show'} smaller parties ({others.map((o) => o.short).join(', ')})
          </button>
          {showOthers && (
            <ul className="mt-1">
              {others.map((p) => (
                <Row key={p.id} partyId={p.id} name={p.short} q={question} user={user} />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
