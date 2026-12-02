'use client';

import { useState } from 'react';
import { Table2 } from 'lucide-react';
import { CompassChart } from '@/components/compass/CompassChart';
import { PointsTable } from '@/components/compass/PointsTable';
import { GLOBAL_X_LABELS, GLOBAL_Y_LABELS, globalPoints, singaporeBand } from '@/lib/chartPoints';
import { nearestGlobalParties, toGlobal, type Position } from '@/lib/scoring';
import { S } from '@/lib/data/sources';
import { SourceLink } from '@/components/ui/SourceLink';
import { SectionHeader } from './SectionHeader';

function describe(g: { economic: number; social: number }) {
  const econ =
    g.economic < 3.5
      ? 'towards more public spending'
      : g.economic > 6.5
        ? 'towards lower taxes'
        : g.economic < 4.5
          ? 'slightly towards more public spending'
          : g.economic > 5.5
            ? 'slightly towards lower taxes'
            : 'in the middle on spending versus taxes';
  const social =
    g.social < 3.5
      ? 'socially liberal'
      : g.social > 6.5
        ? 'socially conservative'
        : g.social < 4.5
          ? 'leaning socially liberal'
          : g.social > 5.5
            ? 'leaning socially conservative'
            : 'in the middle on social values';
  return { econ, social };
}

export function GlobalSection({ you }: { you: Position }) {
  const [table, setTable] = useState(false);
  const points = globalPoints(you);
  const g = toGlobal(you);
  const nearest = nearestGlobalParties(g, 3);
  const d = describe(g);

  return (
    <section aria-labelledby="world" className="scroll-mt-24">
      <SectionHeader id="world" eyebrow="5 · On the world map" title="Where you’d sit among parties abroad">
        Singapore’s whole debate takes place in one part of the global map. Here, parties from other democracies are placed
        by political experts in the Global Party Survey; your position is translated onto the same scales.
      </SectionHeader>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="card p-3 sm:p-4">
          {table ? (
            <div className="p-2">
              <PointsTable
                points={points}
                xName="Spending (0) ↔ lower taxes (10)"
                yName="Liberal (0) ↔ conservative (10)"
                caption="Positions on the world map"
              />
            </div>
          ) : (
            <CompassChart
              points={points}
              domain={[0, 10]}
              step={1.25}
              xLabels={GLOBAL_X_LABELS}
              yLabels={GLOBAL_Y_LABELS}
              band={singaporeBand()}
              ariaLabel={`World map: you are at ${g.economic} on spending versus taxes and ${g.social} on liberal versus conservative, out of 10, among parties from other countries.`}
            />
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-3">
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8125rem] text-ink-2" aria-label="Legend">
              <li className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-ink" aria-hidden /> You
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--party-pap)' }} aria-hidden /> Singapore
                parties
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: 'var(--ref)' }} aria-hidden /> Parties abroad
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setTable((v) => !v)}
              aria-pressed={table}
              className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink-2 hover:text-ink"
            >
              <Table2 size={15} aria-hidden /> {table ? 'Show chart' : 'Show as table'}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="card p-6">
            <p className="text-[1.0625rem] leading-relaxed text-ink">
              On a global scale you sit <strong className="font-semibold">{d.econ}</strong> and are{' '}
              <strong className="font-semibold">{d.social}</strong>.
            </p>
            <p className="mt-4 eyebrow">Your nearest counterparts abroad</p>
            <ol className="mt-2 space-y-2">
              {nearest.map(({ party }, i) => (
                <li key={party.id} className="flex items-baseline gap-3">
                  <span className="tabular w-4 text-sm text-ink-3">{i + 1}</span>
                  <span>
                    <span className="font-medium text-ink">{party.name}</span>{' '}
                    <span className="text-sm text-ink-3">· {party.country}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-line p-6 text-[0.875rem] leading-relaxed text-ink-2">
            <p className="font-semibold text-ink">How this is estimated</p>
            <p className="mt-2">
              The PAP, WP and SDP were rated by experts in the 2019 Global Party Survey. We line up their positions there with
              their positions on our compass, and use that to translate yours. The PSP was founded too late to be surveyed, so
              its spot is estimated the same way (hollow marker).
            </p>
            <p className="mt-2">
              Treat this as a rough guide: the survey dates from 2019, and our statements cover Singapore’s debates, not every
              issue parties abroad disagree on.
            </p>
            <SourceLink source={S.gps} className="mt-3" />
          </div>
        </div>
      </div>
    </section>
  );
}
