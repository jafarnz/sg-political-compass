'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { fontFor, layoutMarks, radiusFor, type LayoutKind, type PlacedLabel } from './layout';

export type PointKind = LayoutKind;

export interface ChartPoint {
  id: string;
  x: number;
  y: number;
  /** Short direct label drawn beside the mark. */
  label: string;
  /** Tooltip heading. */
  title: string;
  /** Tooltip lines. */
  lines?: string[];
  color: string;
  kind: PointKind;
}

export interface CompassChartProps {
  points: ChartPoint[];
  domain: [number, number];
  xLabels: [string, string];
  yLabels: [string, string];
  /** Top-left, top-right, bottom-left, bottom-right. */
  quadrantLabels?: [string, string, string, string];
  /** Optional shaded region, e.g. the span of Singapore's parties on the world map. */
  band?: { x0: number; x1: number; y0: number; y1: number; label: string };
  ariaLabel: string;
  maxSize?: number;
  /** Draw gridlines every `step` domain units. */
  step?: number;
}

const FONT = 'var(--font-sans)';


export function CompassChart({
  points,
  domain,
  xLabels,
  yLabels,
  quadrantLabels,
  band,
  ariaLabel,
  maxSize = 620,
  step,
}: CompassChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const titleId = useId();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = Math.floor(entries[0].contentRect.width);
      if (w > 0) setSize(Math.min(w, maxSize));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [maxSize]);

  const pad = 10;
  const plot = size - pad * 2;
  const [lo, hi] = domain;
  const mid = (lo + hi) / 2;
  const sx = (v: number) => pad + ((v - lo) / (hi - lo)) * plot;
  const sy = (v: number) => pad + ((hi - v) / (hi - lo)) * plot;
  const gridStep = step ?? (hi - lo) / 8;

  // Order matters: the reader's own mark is placed (and labelled) first, references last.
  const ordered = useMemo(() => {
    const rank: Record<PointKind, number> = { you: 0, party: 1, estimated: 2, ref: 3 };
    return [...points].sort((a, b) => rank[a.kind] - rank[b.kind]);
  }, [points]);

  const layout = useMemo(() => {
    if (size === 0) return { pos: new Map<string, { x: number; y: number }>(), labels: [] as PlacedLabel[] };
    return layoutMarks(
      ordered.map((p) => ({ id: p.id, label: p.label, kind: p.kind, x: sx(p.x), y: sy(p.y) })),
      {
        bounds: { x0: pad, y0: pad, x1: size - pad, y1: size - pad },
        // Keep point labels clear of the axis captions.
        reserved: [
          { x0: pad, y0: sy(mid) - 18, x1: pad + 110, y1: sy(mid) - 2 },
          { x0: size - pad - 110, y0: sy(mid) - 18, x1: size - pad, y1: sy(mid) - 2 },
        ],
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ordered, size]);

  const at = (p: ChartPoint) => layout.pos.get(p.id) ?? { x: sx(p.x), y: sy(p.y) };

  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += gridStep) ticks.push(Math.round(v * 100) / 100);

  const activePoint = ordered.find((p) => p.id === active);

  return (
    <div ref={wrapRef} className="relative aspect-square w-full min-w-0" style={{ maxWidth: maxSize }}>
      {size > 0 && (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="group"
        aria-labelledby={titleId}
        className="block select-none"
        onPointerLeave={() => setActive(null)}
      >
        <title id={titleId}>{ariaLabel}</title>
        <rect x={pad} y={pad} width={plot} height={plot} rx={10} fill="var(--surface)" stroke="var(--line)" />

        {band && (
          <g aria-hidden>
            <rect
              x={sx(band.x0)}
              y={sy(band.y1)}
              width={sx(band.x1) - sx(band.x0)}
              height={sy(band.y0) - sy(band.y1)}
              rx={6}
              fill="var(--accent)"
              opacity={0.07}
            />
            <text
              x={sx(band.x0) + 6}
              y={sy(band.y1) + 14}
              fontSize={10.5}
              fontFamily={FONT}
              fill="var(--ink-3)"
              letterSpacing="0.06em"
            >
              {band.label.toUpperCase()}
            </text>
          </g>
        )}

        {/* Grid */}
        <g aria-hidden>
          {ticks.map((t) =>
            t === mid ? null : (
              <g key={t}>
                <line x1={sx(t)} x2={sx(t)} y1={pad} y2={size - pad} stroke="var(--chart-grid)" strokeWidth={1} />
                <line x1={pad} x2={size - pad} y1={sy(t)} y2={sy(t)} stroke="var(--chart-grid)" strokeWidth={1} />
              </g>
            ),
          )}
          <line x1={sx(mid)} x2={sx(mid)} y1={pad} y2={size - pad} stroke="var(--chart-axis)" strokeWidth={1.25} />
          <line x1={pad} x2={size - pad} y1={sy(mid)} y2={sy(mid)} stroke="var(--chart-axis)" strokeWidth={1.25} />
        </g>

        {/* Quadrant names */}
        {quadrantLabels && (
          <g aria-hidden fontFamily={FONT} fontSize={10.5} fill="var(--ink-3)" letterSpacing="0.06em">
            <text x={pad + 10} y={pad + 18}>
              {quadrantLabels[0].toUpperCase()}
            </text>
            <text x={size - pad - 10} y={pad + 18} textAnchor="end">
              {quadrantLabels[1].toUpperCase()}
            </text>
            <text x={pad + 10} y={size - pad - 10}>
              {quadrantLabels[2].toUpperCase()}
            </text>
            <text x={size - pad - 10} y={size - pad - 10} textAnchor="end">
              {quadrantLabels[3].toUpperCase()}
            </text>
          </g>
        )}

        {/* Axis-end labels, set inside the plot along each axis */}
        <g aria-hidden fontFamily={FONT} fontSize={11.5} fontWeight={600} fill="var(--ink-2)">
          <text x={pad + 8} y={sy(mid) - 7}>
            ← {xLabels[0]}
          </text>
          <text x={size - pad - 8} y={sy(mid) - 7} textAnchor="end">
            {xLabels[1]} →
          </text>
          <text x={sx(mid) + 7} y={pad + 36}>
            ↑ {yLabels[1]}
          </text>
          <text x={sx(mid) + 7} y={size - pad - 28}>
            ↓ {yLabels[0]}
          </text>
        </g>

        {/* Points: references first so parties and you draw on top */}
        {[...ordered].reverse().map((p) => {
          const { x: cx, y: cy } = at(p);
          const r = radiusFor(p.kind);
          const isActive = active === p.id;
          const desc = [p.title, ...(p.lines ?? [])].join('. ');
          return (
            <g
              key={p.id}
              tabIndex={0}
              role="img"
              aria-label={desc}
              onPointerEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              onBlur={() => setActive((a) => (a === p.id ? null : a))}
              className="cursor-default outline-none"
            >
              {/* Hit area larger than the mark */}
              <circle cx={cx} cy={cy} r={Math.max(14, r + 8)} fill="transparent" />
              {p.kind === 'you' && <circle cx={cx} cy={cy} r={r + 7} fill="none" stroke={p.color} strokeWidth={1.5} opacity={0.5} />}
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? r + 1.5 : r}
                fill={p.kind === 'estimated' ? 'var(--surface)' : p.color}
                stroke={p.kind === 'estimated' ? p.color : 'var(--surface)'}
                strokeWidth={p.kind === 'estimated' ? 2.5 : 2}
              />
              {isActive && <circle cx={cx} cy={cy} r={r + 5} fill="none" stroke="var(--focus)" strokeWidth={1.5} />}
            </g>
          );
        })}

        {/* Direct labels (text in ink, never in the series colour) */}
        <g aria-hidden fontFamily={FONT}>
          {layout.labels.map((l) => (
            <text
              key={`${l.text}-${l.x}-${l.y}`}
              x={l.x}
              y={l.y + l.baseline}
              textAnchor={l.anchor}
              fontSize={fontFor(l.kind)}
              fontWeight={l.kind === 'ref' ? 500 : 700}
              fill={l.kind === 'ref' ? 'var(--ink-2)' : 'var(--ink)'}
              paintOrder="stroke"
              stroke="var(--surface)"
              strokeWidth={3}
              strokeLinejoin="round"
            >
              {l.text}
            </text>
          ))}
        </g>
      </svg>
      )}

      {size > 0 && activePoint && (
        <div
          role="status"
          className="pointer-events-none absolute z-10 w-max max-w-[15rem] rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-card"
          style={{
            left: Math.min(Math.max(at(activePoint).x + 14, 4), size - 200),
            top: at(activePoint).y > size * 0.7 ? at(activePoint).y - 76 : at(activePoint).y + 14,
          }}
        >
          <p className="flex items-center gap-2 font-semibold text-ink">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: activePoint.color }} aria-hidden />
            {activePoint.title}
          </p>
          {activePoint.lines?.map((l) => (
            <p key={l} className="tabular text-[0.8125rem] text-ink-2">
              {l}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
