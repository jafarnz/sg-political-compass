/**
 * Pure layout for compass marks and their direct labels, shared by the SVG
 * chart and the canvas share image.
 *
 * 1. Marks that would sit on top of each other are nudged apart a few pixels
 *    (display only — tooltips and tables keep exact values). "You" never moves.
 * 2. Each mark first tries for its own label in the first free slot around it.
 * 3. A party label that cannot fit is merged into its nearest neighbour's label
 *    ("WP · PSP"). Anything still unplaced is dropped; legends, tooltips and
 *    the table view still carry it.
 */
export type LayoutKind = 'you' | 'party' | 'estimated' | 'ref';

export interface LayoutInput {
  id: string;
  label: string;
  kind: LayoutKind;
  /** Pixel position before de-overlap. */
  x: number;
  y: number;
}

export interface PlacedLabel {
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
  baseline: number;
  text: string;
  kind: LayoutKind;
}

type Rect = { x0: number; y0: number; x1: number; y1: number };
const overlaps = (a: Rect, b: Rect) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;

export const radiusFor = (kind: LayoutKind) => (kind === 'you' ? 8 : kind === 'ref' ? 4.5 : 6.5);
export const fontFor = (kind: LayoutKind) => (kind === 'ref' ? 11 : 12.5);

export function layoutMarks(
  items: LayoutInput[],
  opts: {
    bounds: Rect;
    /** Extra areas labels must avoid, e.g. axis captions. */
    reserved?: Rect[];
    radius?: (kind: LayoutKind) => number;
    font?: (kind: LayoutKind) => number;
    /** Average glyph width as a fraction of font size. */
    charWidth?: number;
  },
): { pos: Map<string, { x: number; y: number }>; labels: PlacedLabel[] } {
  const R = opts.radius ?? radiusFor;
  const F = opts.font ?? fontFor;
  const cw = opts.charWidth ?? 0.6;
  const pos = new Map<string, { x: number; y: number }>();
  for (const p of items) pos.set(p.id, { x: p.x, y: p.y });

  // 1. De-overlap
  for (let iter = 0; iter < 6; iter++) {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (a.kind === 'ref' && b.kind === 'ref') continue;
        const pa = pos.get(a.id)!;
        const pb = pos.get(b.id)!;
        const need = R(a.kind) + R(b.kind) + 3;
        let dx = pb.x - pa.x;
        let dy = pb.y - pa.y;
        let d = Math.hypot(dx, dy);
        if (d >= need) continue;
        if (d < 0.01) {
          dx = 1;
          dy = 0;
          d = 1;
        }
        const push = need - d;
        const ux = dx / d;
        const uy = dy / d;
        const ma = a.kind !== 'you';
        const mb = b.kind !== 'you';
        const wa = ma ? (mb ? 0.5 : 1) : 0;
        const wb = mb ? (ma ? 0.5 : 1) : 0;
        pa.x -= ux * push * wa;
        pa.y -= uy * push * wa;
        pb.x += ux * push * wb;
        pb.y += uy * push * wb;
      }
    }
  }

  // 2–3. Labels
  type Group = { key: string; text: string; kind: LayoutKind; x: number; y: number; r: number };
  const groups: Group[] = items.map((p) => {
    const pp = pos.get(p.id)!;
    return { key: p.id, text: p.label, kind: p.kind, x: pp.x, y: pp.y, r: R(p.kind) };
  });
  const { bounds } = opts;
  // "You" carries an outer ring 7px beyond its mark.
  const halo = (k: LayoutKind) => (k === 'you' ? 7 : 0);
  const occupied: Rect[] = items.map((p) => {
    const pp = pos.get(p.id)!;
    const r = R(p.kind) + halo(p.kind) + 3;
    return { x0: pp.x - r, y0: pp.y - r, x1: pp.x + r, y1: pp.y + r };
  });
  occupied.push(...(opts.reserved ?? []));
  const placed = new Map<string, PlacedLabel>();
  const rects = new Map<string, Rect>();

  const tryPlace = (g: Group, ignore?: Rect): boolean => {
    const fs = F(g.kind);
    const w = g.text.length * fs * cw + 4;
    const h = fs + 2;
    const r = g.r + halo(g.kind) + 4;
    const { x: cx, y: cy } = g;
    const candidates: Omit<PlacedLabel, 'text' | 'kind'>[] = [
      { x: cx + r, y: cy, anchor: 'start', baseline: fs * 0.35 },
      { x: cx - r, y: cy, anchor: 'end', baseline: fs * 0.35 },
      { x: cx, y: cy - r - 2, anchor: 'middle', baseline: 0 },
      { x: cx, y: cy + r + fs - 2, anchor: 'middle', baseline: 0 },
      { x: cx + r - 2, y: cy - r, anchor: 'start', baseline: 0 },
      { x: cx + r - 2, y: cy + r + fs - 4, anchor: 'start', baseline: 0 },
      { x: cx - r + 2, y: cy - r, anchor: 'end', baseline: 0 },
      { x: cx - r + 2, y: cy + r + fs - 4, anchor: 'end', baseline: 0 },
    ];
    for (const c of candidates) {
      const x0 = c.anchor === 'start' ? c.x : c.anchor === 'end' ? c.x - w : c.x - w / 2;
      const y1 = c.y + c.baseline + 3;
      const rect = { x0, y0: y1 - h, x1: x0 + w, y1 };
      if (rect.x0 < bounds.x0 || rect.x1 > bounds.x1 || rect.y0 < bounds.y0 || rect.y1 > bounds.y1) continue;
      if (occupied.some((o) => o !== ignore && overlaps(o, rect))) continue;
      if (ignore) occupied.splice(occupied.indexOf(ignore), 1);
      occupied.push(rect);
      placed.set(g.key, { ...c, text: g.text, kind: g.kind });
      rects.set(g.key, rect);
      return true;
    }
    return false;
  };

  const failed: Group[] = [];
  for (const g of groups) if (!tryPlace(g)) failed.push(g);
  for (const g of failed) {
    if (g.kind === 'ref' || g.kind === 'you') continue;
    const host = groups
      .filter((o) => o !== g && (o.kind === 'party' || o.kind === 'estimated') && placed.has(o.key))
      .map((o) => ({ o, d: Math.hypot(o.x - g.x, o.y - g.y) }))
      .filter(({ d }) => d < 40)
      .sort((a, b) => a.d - b.d)[0]?.o;
    if (!host) continue;
    const prev = { text: host.text, x: host.x, y: host.y, r: host.r };
    const prevLabel = placed.get(host.key)!;
    const oldRect = rects.get(host.key)!;
    host.text = `${host.text} · ${g.text}`;
    host.x = (host.x + g.x) / 2;
    host.y = (host.y + g.y) / 2;
    host.r = Math.max(host.r, Math.hypot(g.x - host.x, g.y - host.y) + R(g.kind));
    placed.delete(host.key);
    if (!tryPlace(host, oldRect)) {
      // Keep the host's original label; the unplaced mark relies on legend and tooltip.
      Object.assign(host, prev);
      placed.set(host.key, prevLabel);
    }
  }

  return { pos, labels: [...placed.values()] };
}
