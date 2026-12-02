'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { questions } from '@/lib/data/questions';
import { codeFromHash, decodeResponses } from '@/lib/encoding';
import { loadLastResult, saveLastResult } from '@/lib/storage';
import {
  answeredCount,
  MIN_COMPARED,
  nearestGlobalParties,
  partyMatches,
  politicianMatches,
  toGlobal,
  topicBreakdown,
  userPosition,
  type Responses,
} from '@/lib/scoring';
import { archetype } from '@/lib/labels';
import { PartyBadge } from '@/components/ui/party';
import { PoliticianPhoto } from '@/components/ui/PoliticianPhoto';
import { ShareBar } from './ShareBar';
import { PositionSection } from './PositionSection';
import { WhySection } from './WhySection';
import { PartySection } from './PartySection';
import { PoliticianSection } from './PoliticianSection';
import { GlobalSection } from './GlobalSection';
import { TopicSection } from './TopicSection';
import { AnswersSection } from './AnswersSection';

type State = { status: 'loading' } | { status: 'empty' } | { status: 'invalid' } | { status: 'ready'; code: string; r: Responses };

const NAV = [
  ['position', 'Position'],
  ['why', 'Why'],
  ['parties', 'Parties'],
  ['politicians', 'Politicians'],
  ['world', 'World map'],
  ['topics', 'By topic'],
  ['answers', 'Answers'],
] as const;

export function ResultsClient() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const load = () => {
      let code = codeFromHash(window.location.hash);
      if (!code) {
        code = loadLastResult();
        if (code) window.history.replaceState(null, '', `#r=${code}`);
      }
      if (!code) return setState({ status: 'empty' });
      const r = decodeResponses(code);
      if (!r) return setState({ status: 'invalid' });
      saveLastResult(code);
      setState({ status: 'ready', code, r });
    };
    load();
    const onHash = () => {
      if (codeFromHash(window.location.hash)) load();
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (state.status === 'loading') return <div className="min-h-[70vh]" aria-busy="true" />;
  if (state.status !== 'ready') return <EmptyState invalid={state.status === 'invalid'} />;
  return <Results code={state.code} r={state.r} />;
}

function EmptyState({ invalid }: { invalid: boolean }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="eyebrow">Your results</p>
      <h1 className="display mt-3 text-4xl">{invalid ? 'This results link doesn’t work' : 'No results yet'}</h1>
      <p className="mt-4 text-ink-2">
        {invalid
          ? 'It may be incomplete, or from an older version of the quiz. You can take the quiz again in about ten minutes.'
          : 'Take the quiz to see where you stand. Your results are calculated in your browser and never sent anywhere.'}
      </p>
      <Link href="/quiz" className="btn btn-primary mt-8">
        Take the quiz <ArrowRight size={18} aria-hidden />
      </Link>
    </div>
  );
}

function Results({ code, r }: { code: string; r: Responses }) {
  const data = useMemo(() => {
    const you = userPosition(r);
    const parties = partyMatches(r, you);
    const pols = politicianMatches(r);
    return {
      you,
      parties,
      pols,
      topics: topicBreakdown(r),
      answered: answeredCount(r),
      type: archetype(you.economic, you.social),
      nearest: nearestGlobalParties(toGlobal(you), 1)[0],
    };
  }, [r]);

  const mainRanked = data.parties.filter((m) => m.party.tier === 'main');
  const top = mainRanked[0];
  const bottom = mainRanked[mainRanked.length - 1];
  const topPol = data.pols.find((m) => m.compared >= MIN_COMPARED);
  const lowData = data.answered < 15;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="animate-rise pb-10 pt-10 sm:pt-14">
        <p className="eyebrow">
          Your results · based on {data.answered} of {questions.length} statements
        </p>
        <h1 className="display mt-3 text-[2.6rem] sm:text-6xl">{data.type.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-2">{data.type.summary}</p>
        {top && bottom && (
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-2">
            Of the four main parties, you agree most with the {top.party.name} ({top.pct}%) and least with the{' '}
            {bottom.party.name} ({bottom.pct}%).
          </p>
        )}

        {lowData && (
          <div className="mt-6 flex max-w-3xl gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[0.9375rem] text-ink-2">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-ink-3" aria-hidden />
            <p>
              You answered only {data.answered} statements, so these results rest on limited information.{' '}
              <Link href="/quiz" className="link">
                Answer more
              </Link>{' '}
              for a sharper picture.
            </p>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {top && (
            <div className="card flex items-center gap-4 p-4">
              <PartyBadge party={top.party} size={48} />
              <div className="min-w-0">
                <p className="text-[0.8125rem] text-ink-3">Closest party</p>
                <p className="truncate font-semibold text-ink">{top.party.name}</p>
                <p className="tabular text-sm text-ink-2">{top.pct}% agreement</p>
              </div>
            </div>
          )}
          {topPol && (
            <div className="card flex items-center gap-4 p-4">
              <PoliticianPhoto politician={topPol.politician} size={48} priority />
              <div className="min-w-0">
                <p className="text-[0.8125rem] text-ink-3">Closest politician</p>
                <p className="truncate font-semibold text-ink">{topPol.politician.name}</p>
                <p className="tabular text-sm text-ink-2">
                  {topPol.party.short} · {topPol.pct}% agreement
                </p>
              </div>
            </div>
          )}
          {data.nearest && (
            <div className="card flex items-center gap-4 p-4">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-2"
                aria-hidden
              >
                World
              </span>
              <div className="min-w-0">
                <p className="text-[0.8125rem] text-ink-3">Nearest party abroad</p>
                <p className="truncate font-semibold text-ink">{data.nearest.party.name}</p>
                <p className="text-sm text-ink-2">{data.nearest.party.country}</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6">
          <ShareBar
            code={code}
            data={{
              archetype: data.type.title,
              position: data.you,
              topParty: { short: top.party.short, name: top.party.name, pct: top.pct },
              topPolitician: topPol ? { name: topPol.politician.name, party: topPol.party.short, pct: topPol.pct } : undefined,
              url: '',
            }}
          />
        </div>
      </section>

      {/* In-page navigation */}
      <nav
        aria-label="Results sections"
        className="sticky top-14 z-30 -mx-4 mb-12 border-y border-line bg-page/90 px-4 backdrop-blur sm:-mx-6 sm:px-6"
      >
        <ul className="scroll-x flex gap-1 py-2 text-sm">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid grid-cols-1 gap-20">
        <PositionSection you={data.you} />
        <WhySection r={r} you={data.you} />
        <PartySection matches={data.parties} />
        <PoliticianSection matches={data.pols} />
        <GlobalSection you={data.you} />
        <TopicSection rows={data.topics} />
        <AnswersSection r={r} />

        <section className="rounded-2xl border border-line p-6 sm:p-8">
          <h2 className="font-semibold text-ink">Before you take this too seriously</h2>
          <p className="mt-2 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-2">
            These results compare your views with documented positions on 35 statements. They say nothing about candidates’
            character or competence, a party’s record in government or town councils, or the many issues not covered here. Use
            them as a prompt to read the parties’ own manifestos — not as a recommendation for how to vote.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-secondary text-sm">
              How the scoring works
            </Link>
            <Link href="/about#positions" className="btn btn-ghost text-sm">
              See every party’s positions
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
