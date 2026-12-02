import type { AxisId } from '@/lib/data/types';
import { AXIS_META, pastTense, pushPhrase } from '@/lib/labels';
import { contributions, type Contribution, type Position, type Responses } from '@/lib/scoring';
import { fmt } from '@/lib/chartPoints';
import { SectionHeader } from './SectionHeader';
import { AnswerLink } from './AnswerLink';

function Item({ c, axis }: { c: Contribution; axis: AxisId }) {
  const agreeing = c.answer > 0;
  return (
    <li className="border-t border-line py-3 first:border-t-0">
      <AnswerLink id={c.question.id} className="group block">
        <p className="text-[0.9375rem] leading-snug text-ink group-hover:underline group-hover:decoration-line-2 group-hover:underline-offset-4">
          {c.question.statement}
        </p>
        <p className="mt-1 text-[0.8125rem] text-ink-3">
          You {pastTense(c.answer)} — {agreeing ? c.question.agreeMeans : c.question.disagreeMeans}. Moved you{' '}
          {pushPhrase(axis, c.push)}.
        </p>
      </AnswerLink>
    </li>
  );
}

function AxisWhy({ axis, r, value }: { axis: AxisId; r: Responses; value: number }) {
  const m = AXIS_META[axis];
  const all = contributions(r, axis);
  const neg = all.filter((c) => c.push < 0).slice(0, 3);
  const pos = all
    .filter((c) => c.push > 0)
    .sort((a, b) => b.push - a.push)
    .slice(0, 3);
  const negCount = all.filter((c) => c.push < 0).length;
  const posCount = all.filter((c) => c.push > 0).length;
  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold text-ink">{m.name}</h3>
        <p className="tabular text-sm text-ink-2">Your score {fmt(value)}</p>
      </div>
      <p className="mt-1 text-sm text-ink-3">
        {negCount} answer{negCount === 1 ? '' : 's'} pulled you towards {m.negWord}, {posCount} towards {m.posWord}.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <p className="eyebrow">Towards {m.neg}</p>
          {neg.length ? (
            <ul className="mt-1">
              {neg.map((c) => (
                <Item key={c.question.id} c={c} axis={axis} />
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-3">None of your answers.</p>
          )}
        </div>
        <div>
          <p className="eyebrow">Towards {m.pos}</p>
          {pos.length ? (
            <ul className="mt-1">
              {pos.map((c) => (
                <Item key={c.question.id} c={c} axis={axis} />
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-3">None of your answers.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function WhySection({ r, you }: { r: Responses; you: Position }) {
  return (
    <section aria-labelledby="why" className="scroll-mt-24">
      <SectionHeader id="why" eyebrow="2 · Why you landed here" title="The answers that moved you most">
        Each answer nudges you along one axis. These are your strongest pulls in each direction — click any statement to
        see the full explanation and where every party stands.
      </SectionHeader>
      <div className="mt-8 grid grid-cols-1 gap-5">
        <AxisWhy axis="economic" r={r} value={you.economic} />
        <AxisWhy axis="social" r={r} value={you.social} />
        <AxisWhy axis="openness" r={r} value={you.openness} />
      </div>
    </section>
  );
}
