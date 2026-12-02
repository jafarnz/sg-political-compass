'use client';

import { useState } from 'react';
import { Table2 } from 'lucide-react';
import { CompassChart } from '@/components/compass/CompassChart';
import { PointsTable } from '@/components/compass/PointsTable';
import { sgPoints, SG_QUADRANTS, SG_X_LABELS, SG_Y_LABELS, fmt } from '@/lib/chartPoints';
import type { Position } from '@/lib/scoring';
import { mainParties } from '@/lib/data/parties';
import { AxisMeter } from './AxisMeter';
import { SectionHeader } from './SectionHeader';

export function PositionSection({ you }: { you: Position }) {
  const [table, setTable] = useState(false);
  const points = sgPoints(you);
  return (
    <section aria-labelledby="position" className="scroll-mt-24">
      <SectionHeader id="position" eyebrow="1 · Your position" title="Where you land">
        The horizontal axis is economics: how much the state should do to support people and redistribute. The vertical
        axis is governance: civil liberties and checks on power versus order and state authority. Parties are placed with
        exactly the same formula, from their documented positions.
      </SectionHeader>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="card p-3 sm:p-4">
          {table ? (
            <div className="p-2">
              <PointsTable
                points={points}
                xName="Economic (− left / + right)"
                yName="Governance (− liberty / + authority)"
                format={fmt}
                caption="Positions on the Singapore compass"
              />
            </div>
          ) : (
            <CompassChart
              points={points}
              domain={[-10, 10]}
              step={2.5}
              xLabels={SG_X_LABELS}
              yLabels={SG_Y_LABELS}
              quadrantLabels={SG_QUADRANTS}
              ariaLabel={`Your position: economic ${fmt(you.economic)}, governance ${fmt(you.social)}, shown with Singapore's four main parties.`}
            />
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-3">
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8125rem] text-ink-2" aria-label="Legend">
              <li className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-ink" aria-hidden /> You
              </li>
              {mainParties.map((p) => (
                <li key={p.id} className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: `var(--party-${p.id})` }} aria-hidden />
                  {p.short}
                </li>
              ))}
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

        <div className="card flex flex-col gap-7 p-6">
          <AxisMeter axis="economic" value={you.economic} count={you.counts.economic} />
          <AxisMeter axis="social" value={you.social} count={you.counts.social} />
          <AxisMeter axis="openness" value={you.openness} count={you.counts.openness} />
          <p className="border-t border-line pt-4 text-[0.8125rem] leading-relaxed text-ink-3">
            Scores run from −10 to +10. Zero is the middle of Singapore’s debate on these statements, not of politics
            worldwide — see the world map below for that. Openness (foreign talent and immigration) is shown separately
            because it cuts across left and right in Singapore.
          </p>
        </div>
      </div>
    </section>
  );
}
