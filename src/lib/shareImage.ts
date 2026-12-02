/**
 * Draws a 1200×630 share card on a canvas. Drawn directly with the Canvas API
 * (no DOM screenshotting), always in the light palette so shared images look
 * the same everywhere.
 */
import { mainParties } from './data/parties';
import { partyPosition, type Position } from './scoring';
import { axisVerdict } from './labels';
import { fmt } from './chartPoints';
import { layoutMarks, type LayoutKind } from '@/components/compass/layout';

const LIGHT = {
  page: '#f6f5f1',
  surface: '#ffffff',
  ink: '#15171a',
  ink2: '#4c535d',
  ink3: '#6f7680',
  line: '#e3e0d7',
  grid: '#ebe8e0',
  axis: '#b9b4a8',
  accent: '#b3202e',
  party: { pap: '#1f4fa0', wp: '#2aa3dc', psp: '#f08a24', sdp: '#d7262e' } as Record<string, string>,
};

export interface ShareCardData {
  archetype: string;
  position: Position;
  topParty: { short: string; name: string; pct: number };
  topPolitician?: { name: string; party: string; pct: number };
  url: string;
}

const SANS = '"Inter Variable", system-ui, -apple-system, "Segoe UI", sans-serif';
const SERIF = '"Newsreader Variable", Georgia, serif';

export async function drawShareCard(data: ShareCardData): Promise<HTMLCanvasElement> {
  try {
    await Promise.all([
      document.fonts.load(`500 60px ${SERIF}`),
      document.fonts.load(`600 20px ${SANS}`),
      document.fonts.load(`400 20px ${SANS}`),
    ]);
  } catch {
    /* fall back to system fonts */
  }
  const W = 1200;
  const H = 630;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  ctx.fillStyle = LIGHT.page;
  ctx.fillRect(0, 0, W, H);

  // Left column
  const L = 64;
  ctx.fillStyle = LIGHT.accent;
  ctx.fillRect(L, 64, 36, 4);
  ctx.fillStyle = LIGHT.ink3;
  ctx.font = `600 15px ${SANS}`;
  ctx.fillText('SINGAPORE POLITICAL COMPASS', L, 102);

  ctx.fillStyle = LIGHT.ink;
  ctx.font = `500 58px ${SERIF}`;
  wrap(ctx, data.archetype, L, 172, 560, 62);

  const rows: [string, string][] = [
    ['Economic', `${axisVerdict('economic', data.position.economic)} (${fmt(data.position.economic)})`],
    ['Governance', `${axisVerdict('social', data.position.social)} (${fmt(data.position.social)})`],
    ['Openness', `${axisVerdict('openness', data.position.openness)} (${fmt(data.position.openness)})`],
  ];
  let y = 300;
  for (const [k, v] of rows) {
    ctx.fillStyle = LIGHT.ink3;
    ctx.font = `500 17px ${SANS}`;
    ctx.fillText(k, L, y);
    ctx.fillStyle = LIGHT.ink;
    ctx.font = `600 19px ${SANS}`;
    ctx.fillText(v, L + 130, y);
    y += 36;
  }

  ctx.strokeStyle = LIGHT.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, y);
  ctx.lineTo(L + 560, y);
  ctx.stroke();
  y += 40;

  ctx.fillStyle = LIGHT.ink3;
  ctx.font = `500 17px ${SANS}`;
  ctx.fillText('Closest party', L, y);
  ctx.fillStyle = LIGHT.ink;
  ctx.font = `600 19px ${SANS}`;
  ctx.fillText(`${data.topParty.name} · ${data.topParty.pct}%`, L + 160, y);
  if (data.topPolitician) {
    y += 34;
    ctx.fillStyle = LIGHT.ink3;
    ctx.font = `500 17px ${SANS}`;
    ctx.fillText('Closest politician', L, y);
    ctx.fillStyle = LIGHT.ink;
    ctx.font = `600 19px ${SANS}`;
    ctx.fillText(`${data.topPolitician.name} (${data.topPolitician.party}) · ${data.topPolitician.pct}%`, L + 160, y);
  }

  ctx.fillStyle = LIGHT.ink3;
  ctx.font = `400 15px ${SANS}`;
  ctx.fillText(`Take the quiz: ${data.url.replace(/^https?:\/\//, '')}`, L, H - 52);

  // Right: compass
  const size = 470;
  const cx0 = W - 64 - size;
  const cy0 = (H - size) / 2;
  ctx.fillStyle = LIGHT.surface;
  roundRect(ctx, cx0, cy0, size, size, 16);
  ctx.fill();
  ctx.strokeStyle = LIGHT.line;
  ctx.stroke();
  const sx = (v: number) => cx0 + ((v + 10) / 20) * size;
  const sy = (v: number) => cy0 + ((10 - v) / 20) * size;
  ctx.lineWidth = 1;
  for (let t = -7.5; t <= 7.5; t += 2.5) {
    if (t === 0) continue;
    ctx.strokeStyle = LIGHT.grid;
    line(ctx, sx(t), cy0 + 1, sx(t), cy0 + size - 1);
    line(ctx, cx0 + 1, sy(t), cx0 + size - 1, sy(t));
  }
  ctx.strokeStyle = LIGHT.axis;
  ctx.lineWidth = 1.25;
  line(ctx, sx(0), cy0, sx(0), cy0 + size);
  line(ctx, cx0, sy(0), cx0 + size, sy(0));

  ctx.fillStyle = LIGHT.ink2;
  ctx.font = `600 13px ${SANS}`;
  ctx.fillText('← Left', cx0 + 10, sy(0) - 8);
  ctx.textAlign = 'right';
  ctx.fillText('Right →', cx0 + size - 10, sy(0) - 8);
  ctx.textAlign = 'left';
  ctx.fillText('↑ Authority', sx(0) + 8, cy0 + 22);
  ctx.fillText('↓ Liberty', sx(0) + 8, cy0 + size - 12);

  // Marks and labels share the chart's layout logic, scaled for the larger canvas text.
  const items = [
    { id: 'you', label: 'You', kind: 'you' as const, x: sx(data.position.economic), y: sy(data.position.social) },
    ...mainParties.map((p) => {
      const pos = partyPosition(p.id);
      return { id: p.id, label: p.short, kind: 'party' as const, x: sx(pos.economic), y: sy(pos.social) };
    }),
  ];
  const R = (k: LayoutKind) => (k === 'you' ? 10 : 8);
  const F = (k: LayoutKind) => (k === 'you' ? 16 : 15);
  ctx.font = `700 15px ${SANS}`;
  const layout = layoutMarks(items, {
    bounds: { x0: cx0 + 6, y0: cy0 + 6, x1: cx0 + size - 6, y1: cy0 + size - 6 },
    reserved: [
      { x0: cx0, y0: sy(0) - 24, x1: cx0 + 90, y1: sy(0) - 2 },
      { x0: cx0 + size - 90, y0: sy(0) - 24, x1: cx0 + size, y1: sy(0) - 2 },
    ],
    radius: R,
    font: F,
    charWidth: 0.62,
  });
  for (const it of [...items].reverse()) {
    const p = layout.pos.get(it.id)!;
    if (it.kind === 'you') {
      ctx.strokeStyle = LIGHT.ink;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      dot(ctx, p.x, p.y, 10, LIGHT.ink, LIGHT.surface);
    } else {
      dot(ctx, p.x, p.y, 8, LIGHT.party[it.id], LIGHT.surface);
    }
  }
  for (const l of layout.labels) {
    ctx.font = `700 ${F(l.kind)}px ${SANS}`;
    ctx.textAlign = l.anchor === 'middle' ? 'center' : l.anchor === 'end' ? 'right' : 'left';
    ctx.lineWidth = 4;
    ctx.strokeStyle = LIGHT.surface;
    ctx.lineJoin = 'round';
    ctx.strokeText(l.text, l.x, l.y + l.baseline);
    ctx.fillStyle = LIGHT.ink;
    ctx.fillText(l.text, l.x, l.y + l.baseline);
  }
  ctx.textAlign = 'left';

  return canvas;
}

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, ring: string) {
  ctx.beginPath();
  ctx.arc(x, y, r + 2, 0, Math.PI * 2);
  ctx.fillStyle = ring;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(' ');
  let lineText = '';
  let yy = y;
  for (const w of words) {
    const test = lineText ? `${lineText} ${w}` : w;
    if (ctx.measureText(test).width > maxW && lineText) {
      ctx.fillText(lineText, x, yy);
      lineText = w;
      yy += lh;
    } else {
      lineText = test;
    }
  }
  ctx.fillText(lineText, x, yy);
}
