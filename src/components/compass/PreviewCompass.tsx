'use client';

import { CompassChart } from './CompassChart';
import { sgPoints, SG_QUADRANTS, SG_X_LABELS, SG_Y_LABELS } from '@/lib/chartPoints';
import { mainParties } from '@/lib/data/parties';

export function PreviewCompass() {
  return (
    <div>
      <CompassChart
        points={sgPoints()}
        domain={[-10, 10]}
        step={2.5}
        xLabels={SG_X_LABELS}
        yLabels={SG_Y_LABELS}
        quadrantLabels={SG_QUADRANTS}
        ariaLabel="Where Singapore's four main parties sit on the compass, based on their documented positions on the 35 statements."
        maxSize={520}
      />
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 px-2 pt-3 text-[0.8125rem] text-ink-2" aria-label="Legend">
        {mainParties.map((p) => (
          <li key={p.id} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: `var(--party-${p.id})` }} aria-hidden />
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
