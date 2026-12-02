import type { AxisId, Likert } from './data/types';

export const LIKERT: { value: Likert; label: string; short: string }[] = [
  { value: -2, label: 'Strongly disagree', short: 'Strongly disagree' },
  { value: -1, label: 'Disagree', short: 'Disagree' },
  { value: 0, label: 'Neutral', short: 'Neutral' },
  { value: 1, label: 'Agree', short: 'Agree' },
  { value: 2, label: 'Strongly agree', short: 'Strongly agree' },
];

export const likertLabel = (v: Likert) => LIKERT.find((l) => l.value === v)!.label;

/** "You strongly agreed", "You disagreed", "You were neutral". */
export function pastTense(v: Likert): string {
  if (v === 0) return 'were neutral';
  const base = Math.abs(v) === 1 ? '' : 'strongly ';
  return `${base}${v > 0 ? 'agreed' : 'disagreed'}`;
}

export const AXIS_META: Record<
  AxisId,
  { name: string; neg: string; pos: string; negWord: string; posWord: string; negLong: string; posLong: string; question: string }
> = {
  economic: {
    name: 'Economic',
    neg: 'Left',
    pos: 'Right',
    negWord: 'the left',
    posWord: 'the right',
    negLong: 'More state support and redistribution',
    posLong: 'More self-reliance and market solutions',
    question: 'How big a role should the state play in providing for people?',
  },
  social: {
    name: 'Governance & society',
    neg: 'Liberty',
    pos: 'Authority',
    negWord: 'liberty',
    posWord: 'authority',
    negLong: 'More civil liberties and checks on power',
    posLong: 'More order, stability and state authority',
    question: 'How much should the state shape public life, speech and society?',
  },
  openness: {
    name: 'Openness',
    neg: 'Singaporeans first',
    pos: 'Open hub',
    negWord: 'Singaporeans-first',
    posWord: 'openness',
    negLong: 'Prioritise locals in jobs and limit population growth',
    posLong: 'Stay open to foreign talent, trade and immigration',
    question: 'How open should Singapore be to foreign talent and immigration?',
  },
};

/** Words for a −10…+10 score. */
export function strength(v: number): 'strongly' | 'clearly' | 'slightly' | 'centre' {
  const a = Math.abs(v);
  if (a < 1.5) return 'centre';
  if (a < 4) return 'slightly';
  if (a < 7) return 'clearly';
  return 'strongly';
}

export function axisVerdict(axis: AxisId, v: number): string {
  const s = strength(v);
  if (s === 'centre') return axis === 'openness' ? 'Balanced' : 'Centre';
  const prefix = s === 'strongly' ? 'Strongly' : s === 'clearly' ? 'Clearly' : 'Leans';
  if (axis === 'economic') return `${prefix} ${v < 0 ? 'left' : 'right'}`;
  if (axis === 'social') return `${prefix} ${v < 0 ? 'liberty' : 'authority'}`;
  return `${prefix} ${v < 0 ? 'Singaporeans-first' : 'open'}`;
}

export interface Archetype {
  key: string;
  title: string;
  summary: string;
}

const T = 2.5;

/** A plain-language name for where someone sits on the two main axes. */
export function archetype(economic: number, social: number): Archetype {
  const e = economic <= -T ? 'L' : economic >= T ? 'R' : 'C';
  const s = social <= -T ? 'Lib' : social >= T ? 'Auth' : 'C';
  const key = `${e}-${s}`;
  const table: Record<string, Omit<Archetype, 'key'>> = {
    'L-Lib': {
      title: 'Progressive reformer',
      summary:
        'You want a stronger safety net paid for by those who can afford it most, and more checks on government power, from courts to elections. In Singapore, this is where the opposition’s reform agenda sits.',
    },
    'C-Lib': {
      title: 'Liberal reformer',
      summary:
        'You are pragmatic on economics but want more civil liberties, open debate and independent checks on the government.',
    },
    'R-Lib': {
      title: 'Free-market liberal',
      summary:
        'You favour fiscal prudence and market solutions, but also a freer, more competitive political system. No major Singapore party sits squarely here.',
    },
    'L-C': {
      title: 'Social democrat',
      summary:
        'You want the state to do more on wages, housing and healthcare, and you take a middle course on questions of order and freedom.',
    },
    'C-C': {
      title: 'Pragmatic centrist',
      summary:
        'You mix positions from across the spectrum and avoid strong commitments either way — a common outlook in Singapore’s consensus-minded politics.',
    },
    'R-C': {
      title: 'Fiscal conservative',
      summary:
        'You value self-reliance, prudent budgets and targeted help, and take a middle course on civil liberties and state power.',
    },
    'L-Auth': {
      title: 'Communitarian',
      summary:
        'You want generous state support and also value order, stability and firm rules — a big state, both economically and socially.',
    },
    'C-Auth': {
      title: 'Steady-hand conservative',
      summary:
        'You put stability, strong institutions and social order first, and take a pragmatic, middle-of-the-road view on economics.',
    },
    'R-Auth': {
      title: 'Establishment pragmatist',
      summary:
        'You favour self-reliance, fiscal prudence and a strong government focused on order and stability. In Singapore, this is close to the governing PAP’s approach.',
    },
  };
  return { key, ...table[key] };
}

/** Sentence fragment describing how an answer moved someone on an axis. */
export function pushPhrase(axis: AxisId, push: number): string {
  const m = AXIS_META[axis];
  const amount = Math.abs(push) === 2 ? 'strongly' : 'slightly';
  return `${amount} towards ${push < 0 ? m.negWord : m.posWord}`;
}
