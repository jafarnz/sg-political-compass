import type { ChartPoint } from '@/components/compass/CompassChart';
import { mainParties, partyById } from './data/parties';
import { globalParties } from './data/global';
import { partyPosition, toGlobal, type Position } from './scoring';
import { axisVerdict } from './labels';

export const fmt = (v: number) => (v > 0 ? `+${v.toFixed(1)}` : v < 0 ? `−${Math.abs(v).toFixed(1)}` : '0.0');

export const SG_X_LABELS: [string, string] = ['Left', 'Right'];
export const SG_Y_LABELS: [string, string] = ['Liberty', 'Authority'];
export const SG_QUADRANTS: [string, string, string, string] = [
  'State & order',
  'Market & order',
  'State & liberty',
  'Market & liberty',
];

export function sgPoints(you?: Pick<Position, 'economic' | 'social'>): ChartPoint[] {
  const pts: ChartPoint[] = mainParties.map((p) => {
    const pos = partyPosition(p.id);
    return {
      id: p.id,
      x: pos.economic,
      y: pos.social,
      label: p.short,
      title: p.name,
      lines: [
        `Economic ${fmt(pos.economic)} · ${axisVerdict('economic', pos.economic)}`,
        `Governance ${fmt(pos.social)} · ${axisVerdict('social', pos.social)}`,
      ],
      color: `var(--party-${p.id})`,
      kind: 'party',
    };
  });
  if (you) {
    pts.push({
      id: 'you',
      x: you.economic,
      y: you.social,
      label: 'You',
      title: 'You',
      lines: [
        `Economic ${fmt(you.economic)} · ${axisVerdict('economic', you.economic)}`,
        `Governance ${fmt(you.social)} · ${axisVerdict('social', you.social)}`,
      ],
      color: 'var(--you)',
      kind: 'you',
    });
  }
  return pts;
}

export const GLOBAL_X_LABELS: [string, string] = ['Public spending', 'Lower taxes'];
export const GLOBAL_Y_LABELS: [string, string] = ['Liberal', 'Conservative'];

export function globalPoints(you?: Pick<Position, 'economic' | 'social'>): ChartPoint[] {
  const pts: ChartPoint[] = globalParties.map((g) => ({
    id: g.id,
    x: g.economic,
    y: g.social,
    label: g.label,
    title: `${g.name} (${g.country})`,
    lines: [`Spending ↔ taxes ${g.economic.toFixed(1)} / 10`, `Liberal ↔ conservative ${g.social.toFixed(1)} / 10`],
    color: 'var(--ref)',
    kind: 'ref',
  }));
  for (const p of mainParties) {
    if (p.gps) {
      pts.push({
        id: `sg-${p.id}`,
        x: p.gps.economic,
        y: p.gps.social,
        label: p.short,
        title: `${p.name} (Singapore)`,
        lines: [
          `Spending ↔ taxes ${p.gps.economic.toFixed(1)} / 10`,
          `Liberal ↔ conservative ${p.gps.social.toFixed(1)} / 10`,
          'Expert survey placement',
        ],
        color: `var(--party-${p.id})`,
        kind: 'party',
      });
    } else {
      const est = toGlobal(partyPosition(p.id));
      pts.push({
        id: `sg-${p.id}`,
        x: est.economic,
        y: est.social,
        label: `${p.short} (est.)`,
        title: `${p.name} (Singapore)`,
        lines: [
          `Spending ↔ taxes ${est.economic.toFixed(1)} / 10`,
          `Liberal ↔ conservative ${est.social.toFixed(1)} / 10`,
          'Not in the survey — estimated from its stances here',
        ],
        color: `var(--party-${p.id})`,
        kind: 'estimated',
      });
    }
  }
  if (you) {
    const g = toGlobal(you);
    pts.push({
      id: 'you',
      x: g.economic,
      y: g.social,
      label: 'You',
      title: 'You (estimated)',
      lines: [`Spending ↔ taxes ${g.economic.toFixed(1)} / 10`, `Liberal ↔ conservative ${g.social.toFixed(1)} / 10`],
      color: 'var(--you)',
      kind: 'you',
    });
  }
  return pts;
}

/** The box spanned by Singapore's four main parties on the world map. */
export function singaporeBand() {
  const xs: number[] = [];
  const ys: number[] = [];
  for (const p of mainParties) {
    const g = p.gps ?? toGlobal(partyPosition(p.id));
    xs.push(g.economic);
    ys.push(g.social);
  }
  const padding = 0.45;
  return {
    x0: Math.max(0, Math.min(...xs) - padding),
    x1: Math.min(10, Math.max(...xs) + padding),
    y0: Math.max(0, Math.min(...ys) - padding),
    y1: Math.min(10, Math.max(...ys) + padding),
    label: 'Singapore’s parties',
  };
}

export const partyName = (id: keyof typeof partyById) => partyById[id].name;
