import type { ChartPoint } from './CompassChart';

/** Accessible table twin for a compass chart: every plotted value, readable without hovering. */
export function PointsTable({
  points,
  xName,
  yName,
  format = (v: number) => v.toFixed(1),
  caption,
}: {
  points: ChartPoint[];
  xName: string;
  yName: string;
  format?: (v: number) => string;
  caption: string;
}) {
  return (
    <div className="scroll-x">
      <table className="w-full min-w-[22rem] border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-left text-ink-3">
            <th scope="col" className="py-2 pr-4 font-medium">
              Who
            </th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">
              {xName}
            </th>
            <th scope="col" className="py-2 text-right font-medium">
              {yName}
            </th>
          </tr>
        </thead>
        <tbody>
          {points.map((p) => (
            <tr key={p.id} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 pr-4 text-left font-medium text-ink">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full"
                    style={
                      p.kind === 'estimated'
                        ? { border: `2px solid ${p.color}` }
                        : { background: p.color }
                    }
                  />
                  {p.title}
                </span>
              </th>
              <td className="tabular py-2 pr-4 text-right text-ink-2">{format(p.x)}</td>
              <td className="tabular py-2 text-right text-ink-2">{format(p.y)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
