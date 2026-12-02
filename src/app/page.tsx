import Link from 'next/link';
import { ArrowRight, BookOpenText, Globe2, Scale, UsersRound } from 'lucide-react';
import { PreviewCompass } from '@/components/compass/PreviewCompass';
import { PartyBadge } from '@/components/ui/party';
import { PoliticianPhoto } from '@/components/ui/PoliticianPhoto';
import { mainParties, otherParties } from '@/lib/data/parties';
import { politicians } from '@/lib/data/politicians';
import { questions } from '@/lib/data/questions';
import { topics } from '@/lib/data/topics';
import { SITE } from '@/lib/site';

const features = [
  {
    icon: Scale,
    title: 'Your position, explained',
    body: 'See where you land on the economy, on governance and civil liberties, and on openness to immigration — and which answers put you there.',
  },
  {
    icon: UsersRound,
    title: 'Parties and politicians',
    body: 'How closely you agree with each party, and which politicians’ records — votes, speeches and proposals — come closest to yours.',
  },
  {
    icon: Globe2,
    title: 'On the world map',
    body: 'Where you and Singapore’s parties sit among parties abroad, using an international survey of political experts.',
  },
  {
    icon: BookOpenText,
    title: 'Every statement explained',
    body: 'Each statement comes with neutral background, the case for and against, and sourced positions from every party.',
  },
];

export default function Home() {
  const faces = politicians.filter((p) => p.records.length > 0).slice(0, 9);
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="animate-rise">
          <p className="eyebrow">
            {questions.length} statements · about 10 minutes · updated {SITE.updated}
          </p>
          <h1 className="display mt-4 text-[2.6rem] sm:text-6xl">Where do you stand in Singapore politics?</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Rate statements drawn from real proposals by Singapore’s parties and politicians. See where you land next to the
            PAP, Workers’ Party, PSP and SDP, which politicians are closest to your views, and where you would sit among
            parties around the world.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/quiz" className="btn btn-primary text-base">
              Start the quiz <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="#how-it-works" className="btn btn-secondary text-base">
              How it works
            </Link>
          </div>
          <p className="mt-5 max-w-md text-sm text-ink-3">
            Not voting advice. No sign-up, no tracking — your answers stay in your browser.
          </p>
        </div>
        <div className="card mx-auto w-full max-w-[540px] p-3 sm:p-4">
          <PreviewCompass />
          <p className="px-2 pb-1 pt-3 text-[0.8125rem] text-ink-3">
            Where the four main parties land on the 35 statements, from their manifestos, votes and public statements.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px overflow-hidden px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="py-8 md:px-6 lg:first:pl-0">
              <f.icon size={22} className="text-accent-text" aria-hidden />
              <h2 className="mt-4 font-semibold text-ink">{f.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="display mt-3 text-4xl">Built on the record, not on guesswork</h2>
            <p className="mt-5 text-ink-2">
              Every statement is a live debate in Singapore — a proposal in a GE2025 manifesto, a law passed in Parliament,
              or a policy the government defends. Every party position links to its source.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-4">
            {[
              [
                'Rate each statement',
                'From strongly disagree to strongly agree, or skip it. Flag the issues that matter most to you and they count double in your matches.',
              ],
              [
                'We compare, statement by statement',
                'Your answers are matched against each party’s documented stance and each politician’s record. Nothing is weighted towards any party.',
              ],
              [
                'See why, not just what',
                'Your results explain which answers moved you where, and show every party’s reasoning alongside yours.',
              ],
            ].map(([t, b], i) => (
              <li key={t} className="card flex gap-5 p-6">
                <span className="display text-3xl text-ink-3">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <p className="eyebrow">What it covers</p>
        <h2 className="display mt-3 text-4xl">Nine areas Singaporeans argue about</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => {
            const n = questions.filter((q) => q.topic === t.id).length;
            return (
              <li key={t.id} className="border-t border-line pt-4">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold">{t.label}</span>
                  <span className="tabular text-sm text-ink-3">{n}</span>
                </p>
                <p className="mt-1 text-[0.9375rem] text-ink-2">{t.blurb}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Who is included */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="eyebrow">Who’s included</p>
          <h2 className="display mt-3 text-4xl">The parties on the ballot</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {mainParties.map((p) => (
              <article key={p.id} className="rounded-2xl border border-line p-6">
                <div className="flex items-center gap-4">
                  <PartyBadge party={p} size={48} />
                  <div>
                    <h3 className="font-semibold leading-tight">{p.name}</h3>
                    <p className="text-sm text-ink-3">
                      Led by {p.leader} · founded {p.founded}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">{p.description}</p>
                <p className="mt-3 text-sm text-ink-3">GE2025: {p.ge2025}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[0.9375rem] text-ink-2">
            Also matched where they published positions:{' '}
            {otherParties.map((p, i) => (
              <span key={p.id}>
                {p.name} ({p.short}){i < otherParties.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex -space-x-2">
              {faces.map((p) => (
                <PoliticianPhoto key={p.id} politician={p} size={44} />
              ))}
            </div>
            <p className="max-w-xl text-[0.9375rem] text-ink-2">
              Plus {politicians.length} politicians — ministers, MPs and party leaders — matched on their own votes, speeches and
              proposals where they are on the record.
            </p>
          </div>
        </div>
      </section>

      {/* Read this first */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="eyebrow">Read this first</p>
        <h2 className="display mt-3 text-4xl">What this quiz is — and isn’t</h2>
        <div className="prose-body mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink-2">
          <p>
            This is a tool for seeing where your views sit <em>relative to</em> Singapore’s parties and politicians on a set of
            real policy debates. It is a starting point for thinking, not a verdict on who to vote for.
          </p>
          <p>
            It cannot capture what many voters weigh most: a candidate’s character and competence, a party’s track record and
            capacity to govern, town council management, or local issues. Thirty-five statements are a sample of politics, not
            the whole of it. Where a party has not taken a public position, we say so rather than guess.
          </p>
          <p>
            It is independent and not affiliated with any party. Read the{' '}
            <Link href="/about" className="link">
              methodology
            </Link>{' '}
            to see exactly how results are calculated.
          </p>
        </div>
        <div className="mt-10">
          <Link href="/quiz" className="btn btn-primary text-base">
            Start the quiz <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
