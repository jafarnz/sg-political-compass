import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { questions } from '@/lib/data/questions';
import { parties } from '@/lib/data/parties';
import { politicians } from '@/lib/data/politicians';
import { topics } from '@/lib/data/topics';
import { S } from '@/lib/data/sources';
import { axisQuestions, globalMapping, partyCoverage, partyPosition } from '@/lib/scoring';
import { fmt } from '@/lib/chartPoints';
import { SourceLink } from '@/components/ui/SourceLink';
import { PartySwatch } from '@/components/ui/party';
import type { Likert } from '@/lib/data/types';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Methodology & sources',
  description: 'How the Singapore Political Compass chooses statements, sources party positions and calculates results.',
};

const GLYPH: Record<Likert, string> = { 2: '++', 1: '+', 0: '0', [-1]: '−', [-2]: '−−' };
const WORD: Record<Likert, string> = {
  2: 'Strongly agrees',
  1: 'Agrees',
  0: 'Neutral',
  [-1]: 'Disagrees',
  [-2]: 'Strongly disagrees',
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="display mt-16 scroll-mt-24 text-3xl">
      {children}
    </h2>
  );
}

export default function AboutPage() {
  const primarySources = [S.wpManifesto, S.pspManifesto, S.sdpPolicy, S.papManifesto, S.manifestoDb, S.gps];
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="eyebrow">Methodology &amp; sources · reviewed {SITE.updated}</p>
        <h1 className="display mt-3 text-5xl">How this works</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-2">
          Everything here is designed to be checkable: each statement is a real debate, each party position links to its
          source, and the maths is simple enough to follow by hand.
        </p>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2 text-sm">
          {[
            ['what', 'What it is'],
            ['statements', 'The statements'],
            ['positions-source', 'Party positions'],
            ['compass', 'The compass'],
            ['matching', 'Matching'],
            ['world', 'World map'],
            ['limits', 'Limitations'],
            ['privacy', 'Privacy'],
            ['positions', 'All positions'],
            ['credits', 'Credits'],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-line px-3 py-1.5 text-ink-2 hover:border-line-2 hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="max-w-3xl text-[1.0625rem] leading-relaxed text-ink-2 [&_p]:mt-4 [&_li]:mt-2">
        <H2 id="what">What it is — and isn’t</H2>
        <p>
          The Singapore Political Compass shows where your views sit <em>relative to</em> Singapore’s parties and politicians
          on a set of real policy debates. It is independent, has no affiliation with any party, and is not voting advice. A
          vote is about more than positions on 35 statements: candidates, competence, track record and local issues all
          matter, and none of them are measured here.
        </p>

        <H2 id="statements">How the statements were chosen</H2>
        <p>
          The {questions.length} statements cover nine topics, from taxes and housing to civil liberties. Each one is a live
          question in Singapore politics: a proposal in a GE2025 manifesto, a law recently passed or contested in Parliament,
          or a policy the government actively defends. Each comes with neutral background and the strongest arguments on both
          sides.
        </p>
        <p>
          Wording alternates direction within each axis — some statements are phrased so that agreeing is a “left” or
          “liberty” answer, others so that agreeing is “right” or “authority”. That way, someone who tends to agree with
          everything is not pushed into a corner. (Agreeing with every statement puts you within a point of the centre.)
        </p>
        <ul className="list-disc pl-5">
          <li>
            <strong className="font-semibold text-ink">Economic axis</strong> ({axisQuestions.economic.length} statements):
            more state support and redistribution (left) versus self-reliance, fiscal prudence and market solutions (right).
          </li>
          <li>
            <strong className="font-semibold text-ink">Governance axis</strong> ({axisQuestions.social.length} statements):
            civil liberties and checks on power (liberty) versus order, stability and state authority (authority).
          </li>
          <li>
            <strong className="font-semibold text-ink">Openness</strong> ({axisQuestions.openness.length} statements):
            Singaporeans-first versus an open global hub. Shown separately because in Singapore it cuts across left and right.
          </li>
          <li>
            Three statements (ministerial pay, CPF withdrawals and climate) sit on no axis; they count towards party and
            politician matches only.
          </li>
        </ul>

        <H2 id="positions-source">Where party positions come from</H2>
        <p>
          Opposition positions come from the parties’ GE2025 manifestos, their votes and speeches in Parliament, and public
          statements. The PAP’s come from government policy, legislation it has passed, and ministers’ statements. Smaller
          parties’ positions come from their GE2025 manifestos, as compiled in the We, The Citizens manifesto database. Every
          position is shown with a short explanation and a link to its source.
        </p>
        <p>
          Where we could not find a clear public position, we say so (“no clear position”) rather than infer one. The four main
          parties have documented positions on most statements; you can see every gap in the{' '}
          <a href="#positions" className="link">
            full positions table
          </a>
          .
        </p>
        <ul className="flex flex-col gap-1.5 !pl-0">
          {primarySources.map((s) => (
            <li key={s.url} className="list-none">
              <SourceLink source={s} />
            </li>
          ))}
        </ul>

        <H2 id="compass">How your position is calculated</H2>
        <p>
          Each answer is scored from −2 (strongly disagree) to +2 (strongly agree), then multiplied by the statement’s
          direction (+1 or −1) to get how far it pulls you towards one end of its axis. Your score on an axis is the average
          pull across the statements you answered on it, scaled to run from −10 to +10. Skipped statements are left out;
          “neutral” counts as a zero and pulls you towards the centre.
        </p>
        <p>
          Parties are placed with exactly the same formula, using their positions as if they were answers. Where a party has no
          public position on a statement, it is treated as neutral for placement — otherwise a party would be pushed towards
          the extremes simply because of which issues it has chosen to speak on.
        </p>
        <div className="card mt-6 overflow-hidden !text-[0.9375rem]">
          <div className="scroll-x">
          <table className="w-full min-w-[22rem] border-collapse">
            <caption className="sr-only">Where the main parties land</caption>
            <thead>
              <tr className="border-b border-line text-left text-sm text-ink-3">
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Party
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  Economic
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  Governance
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  Openness
                </th>
              </tr>
            </thead>
            <tbody>
              {parties
                .filter((p) => p.tier === 'main')
                .map((p) => {
                  const pos = partyPosition(p.id);
                  const cov = partyCoverage(p.id);
                  return (
                    <tr key={p.id} className="border-b border-line last:border-0">
                      <th scope="row" className="px-4 py-2.5 text-left font-medium text-ink">
                        <span className="inline-flex items-center gap-2">
                          <PartySwatch id={p.id} /> {p.short}
                        </span>
                      </th>
                      <td className="tabular px-4 py-2.5 text-right">
                        {fmt(pos.economic)} <span className="text-xs text-ink-3">({cov.economic}/{axisQuestions.economic.length})</span>
                      </td>
                      <td className="tabular px-4 py-2.5 text-right">
                        {fmt(pos.social)} <span className="text-xs text-ink-3">({cov.social}/{axisQuestions.social.length})</span>
                      </td>
                      <td className="tabular px-4 py-2.5 text-right">
                        {fmt(pos.openness)} <span className="text-xs text-ink-3">({cov.openness}/{axisQuestions.openness.length})</span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          </div>
          <p className="border-t border-line px-4 py-2.5 text-sm text-ink-3">
            In brackets: how many statements on each axis the party has a documented position on.
          </p>
        </div>
        <p>
          Zero marks the middle of Singapore’s debate on these statements — not the global centre. The three opposition parties
          land close together because, on these issues, their platforms largely overlap; they differ most on immigration and
          on social questions such as the death penalty.
        </p>

        <H2 id="matching">How party and politician matches work</H2>
        <p>
          Matches compare you statement by statement, the approach used by voting-advice tools such as Germany’s Wahl-O-Mat.
          For each statement where you and a party both have a position, agreement is 1 − |your answer − their answer| ÷ 4:
          identical answers score 100%, opposite extremes 0%, one step apart 75%. Statements you marked “matters a lot to me”
          count double. Your match is the weighted average. Smaller parties are only ranked when there are at least six
          statements to compare.
        </p>
        <p>
          For politicians, we use their own record wherever they have personally voted, spoken or campaigned on a statement —
          each record is sourced — and their party’s position otherwise. Because MPs in Singapore almost always vote with
          their party, politicians from the same party often score similarly; their individual records are what separate them.
        </p>

        <H2 id="world">The world map</H2>
        <p>
          The world map uses the 2019 Global Party Survey (Pippa Norris, Harvard), in which political scientists placed over
          1,000 parties worldwide on common scales. We use its spending-versus-taxes scale for the horizontal axis and its
          liberal-versus-conservative social values scale (which explicitly includes democratic participation) for the
          vertical axis.
        </p>
        <p>
          The PAP, WP and SDP were all surveyed. We fit a straight line between each party’s position on our compass and its
          position in the survey, and use that line to translate your position (spending ↔ taxes ={' '}
          {globalMapping.econ.a.toFixed(2)} + {globalMapping.econ.b.toFixed(3)} × economic score; liberal ↔ conservative ={' '}
          {globalMapping.social.a.toFixed(2)} + {globalMapping.social.b.toFixed(3)} × governance score). The PSP, founded in
          2019, was not surveyed and is estimated the same way. This is a rough guide: the survey is from 2019, and our
          statements cover Singapore’s debates rather than every issue that divides parties abroad.
        </p>

        <H2 id="limits">Limitations</H2>
        <ul className="list-disc pl-5">
          <li>35 statements are a sample of politics, not all of it. A different set of statements would produce somewhat different results.</li>
          <li>
            Party positions are summarised on a five-point scale. Real positions have nuance, and the notes and sources are there
            so you can judge for yourself.
          </li>
          <li>
            The governing party’s positions are largely visible through what the government does; opposition parties’ through
            what they propose. Proposals are easier to agree with than trade-offs already paid for — keep that asymmetry in mind.
          </li>
          <li>Positions change. These were reviewed in {SITE.updated}.</li>
        </ul>

        <H2 id="privacy">Privacy</H2>
        <p>
          The site has no server-side code, no accounts, no analytics and no cookies. Your answers are saved only in your
          browser’s local storage so you can resume. A results link stores your answers in the part of the address after the
          “#”, which browsers never send to the server.
        </p>
      </div>

      {/* Positions table */}
      <section aria-labelledby="positions" className="mt-6">
        <H2 id="positions">Every party’s position</H2>
        <p className="mt-3 max-w-3xl text-[1.0625rem] text-ink-2">
          <span className="tabular font-semibold text-ink">++</span> strongly agrees · <span className="tabular font-semibold text-ink">+</span> agrees ·{' '}
          <span className="tabular font-semibold text-ink">0</span> neutral or no party line · <span className="tabular font-semibold text-ink">−</span> disagrees ·{' '}
          <span className="tabular font-semibold text-ink">−−</span> strongly disagrees · <span className="text-ink-3">·</span> no clear position.
          Hover a cell for the party’s reasoning; full notes and sources are in each statement’s explainer.
        </p>
        <div className="card mt-6 overflow-hidden">
          <div className="scroll-x">
            <table className="w-full min-w-[52rem] border-collapse text-sm">
              <caption className="sr-only">Documented positions of every party on every statement</caption>
              <thead>
                <tr className="border-b border-line text-ink-3">
                  <th scope="col" className="px-4 py-3 text-left font-medium">
                    Statement
                  </th>
                  {parties.map((p) => (
                    <th key={p.id} scope="col" className="w-14 px-2 py-3 text-center font-medium">
                      <abbr title={p.name} className="no-underline">
                        {p.short}
                      </abbr>
                    </th>
                  ))}
                </tr>
              </thead>
              {topics.map((t) => (
                <tbody key={t.id}>
                  <tr className="border-b border-line bg-surface-2/60">
                    <th colSpan={parties.length + 1} scope="colgroup" className="px-4 py-2 text-left text-[0.8125rem] font-semibold text-ink">
                      {t.label}
                    </th>
                  </tr>
                  {questions
                    .filter((q) => q.topic === t.id)
                    .map((q) => (
                      <tr key={q.id} className="border-b border-line last:border-0">
                        <th scope="row" className="max-w-[28rem] px-4 py-2.5 text-left font-normal leading-snug text-ink">
                          {q.statement}
                        </th>
                        {parties.map((p) => {
                          const s = q.stances[p.id];
                          return (
                            <td key={p.id} className="tabular px-2 py-2.5 text-center" title={s ? `${p.short}: ${WORD[s.v]} — ${s.note}` : `${p.short}: no clear position`}>
                              {s ? (
                                <span className="font-semibold text-ink">{GLYPH[s.v]}</span>
                              ) : (
                                <span className="text-ink-3" aria-label="no clear position">
                                  ·
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      {/* Credits */}
      <section aria-labelledby="credits" className="max-w-4xl">
        <H2 id="credits">Image credits</H2>
        <p className="mt-3 text-[1.0625rem] text-ink-2">
          Politicians’ photos are from Wikimedia Commons under the licences below. Party logos are the trademarks of their
          respective parties and are used only to identify them.
        </p>
        <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          {politicians.map((p) => (
            <li key={p.id} className="border-t border-line pt-3">
              <span className="font-medium text-ink">{p.name}</span>
              <span className="block text-ink-3">
                {p.photoCredit.author} ·{' '}
                <a href={p.photoCredit.source} target="_blank" rel="noopener noreferrer" className="underline decoration-line-2 underline-offset-2 hover:text-ink">
                  {p.photoCredit.license}, via Wikimedia Commons
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16">
        <Link href="/quiz" className="btn btn-primary">
          Take the quiz <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
