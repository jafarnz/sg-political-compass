import type { AxisId } from '@/lib/data/types';
import { mainParties } from '@/lib/data/parties';
import { partyPosition } from '@/lib/scoring';
import { AXIS_META, axisVerdict } from '@/lib/labels';
import { fmt } from '@/lib/chartPoints';

/** A −10…+10 track with your position and the four main parties marked beneath. */
export function AxisMeter({ axis, value, count }: { axis: AxisId; value: number; count: number }) {
  const m = AXIS_META[axis];
  const pct = (v: number) => `${((v + 10) / 20) * 100}%`;
  const parties = mainParties.map((p) => ({ p, v: partyPosition(p.id)[axis] }));
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-semibold text-ink">{m.name}</p>
        <p className="tabular text-sm text-ink-2">
          {count === 0 ? 'Not enough answers' : `${axisVerdict(axis, value)} · ${fmt(value)}`}
        </p>
      </div>
      <div className="relative mt-3 h-8" role="img" aria-label={`${m.name}: ${fmt(value)} on a scale from −10 (${m.neg}) to +10 (${m.pos}).`}>
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-surface-3" />
        <div className="absolute top-1/2 h-3 w-px -translate-y-1/2" style={{ left: '50%', background: 'var(--chart-axis)' }} />
        {parties.map(({ p, v }) => (
          <span
            key={p.id}
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-surface"
            style={{ left: pct(v), background: `var(--party-${p.id})` }}
            title={`${p.short} ${fmt(v)}`}
          />
        ))}
        {count > 0 && (
          <span
            className="absolute top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink ring-[3px] ring-surface"
            style={{ left: pct(value) }}
          />
        )}
      </div>
      <div className="mt-1 flex justify-between text-[0.75rem] text-ink-3">
        <span>{m.neg}</span>
        <span>{m.pos}</span>
      </div>
      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[0.75rem] text-ink-3" aria-hidden>
        {parties.map(({ p, v }) => (
          <span key={p.id} className="tabular inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full" style={{ background: `var(--party-${p.id})` }} />
            {p.short} {fmt(v)}
          </span>
        ))}
      </p>
    </div>
  );
}
