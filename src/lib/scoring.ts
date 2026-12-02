/**
 * Scoring engine.
 *
 * Two separate ideas, deliberately kept apart:
 *
 * 1. POSITION (the compass). For each axis, every answered statement on that
 *    axis contributes `answer × direction`, in −2…+2. The position is the mean
 *    contribution scaled to −10…+10. Parties are placed with exactly the same
 *    formula from their stances, so you and they are measured on one ruler.
 *    A party with no public position on a statement is treated as neutral (0)
 *    for placement — otherwise parties would be pushed to extremes simply by
 *    which statements they happen to have spoken about.
 *
 * 2. AGREEMENT (party and politician matches). Statement by statement,
 *    agreement = 1 − |you − them| / 4 (1 = identical answer, 0 = opposite
 *    extremes). Statements you marked as important count double. Statements
 *    you skipped, or where they have no stated position, are left out. This is
 *    the method used by voting-advice tools such as Germany’s Wahl-O-Mat.
 */
import { questions, questionById } from './data/questions';
import { parties, partyById, mainParties } from './data/parties';
import { politicians } from './data/politicians';
import { globalParties } from './data/global';
import { topics } from './data/topics';
import type { AxisId, Likert, Party, PartyId, Politician, Question, TopicId } from './data/types';

export type Answer = Likert | null;

export interface Responses {
  answers: Record<string, Answer>;
  important: Record<string, boolean>;
}

export const AXES: AxisId[] = ['economic', 'social', 'openness'];

export const axisQuestions: Record<AxisId, Question[]> = {
  economic: questions.filter((q) => q.axis === 'economic'),
  social: questions.filter((q) => q.axis === 'social'),
  openness: questions.filter((q) => q.axis === 'openness'),
};

export interface Position {
  economic: number;
  social: number;
  openness: number;
  /** How many statements fed each axis. */
  counts: Record<AxisId, number>;
}

const round1 = (n: number) => Math.round(n * 10) / 10;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function positionFrom(valueFor: (q: Question) => Likert | null | undefined, missingAsNeutral: boolean): Position {
  const result = { economic: 0, social: 0, openness: 0, counts: { economic: 0, social: 0, openness: 0 } } as Position;
  for (const axis of AXES) {
    let sum = 0;
    let n = 0;
    for (const q of axisQuestions[axis]) {
      const v = valueFor(q);
      if (v === null || v === undefined) {
        if (missingAsNeutral) n += 1;
        continue;
      }
      sum += v * q.dir;
      n += 1;
    }
    result[axis] = n === 0 ? 0 : round1((sum / (2 * n)) * 10);
    result.counts[axis] = n;
  }
  return result;
}

export function userPosition(r: Responses): Position {
  return positionFrom((q) => r.answers[q.id] ?? null, false);
}

const partyPositionCache = new Map<PartyId, Position>();
export function partyPosition(id: PartyId): Position {
  const cached = partyPositionCache.get(id);
  if (cached) return cached;
  const pos = positionFrom((q) => q.stances[id]?.v, true);
  partyPositionCache.set(id, pos);
  return pos;
}

/** How many statements on each axis a party has a documented stance on. */
export function partyCoverage(id: PartyId): Record<AxisId, number> {
  const out = { economic: 0, social: 0, openness: 0 } as Record<AxisId, number>;
  for (const axis of AXES) out[axis] = axisQuestions[axis].filter((q) => q.stances[id]).length;
  return out;
}

// ───────────────────────────────────── Agreement ─────────────────────────────────────

export type StanceOrigin = 'record' | 'party';

export interface MatchDetail {
  question: Question;
  user: Likert;
  other: Likert;
  /** 0…1 */
  agreement: number;
  weight: number;
  origin: StanceOrigin;
  note: string;
}

export interface MatchResult {
  pct: number;
  compared: number;
  agree: number;
  disagree: number;
  details: MatchDetail[];
}

type StanceLookup = (q: Question) => { v: Likert; note: string; origin: StanceOrigin } | undefined;

export function agreementBetween(a: Likert, b: Likert): number {
  return 1 - Math.abs(a - b) / 4;
}

/** Same side of neutral (or both neutral) = agree; opposite sides = disagree. */
export function sideOf(v: Likert): -1 | 0 | 1 {
  return v > 0 ? 1 : v < 0 ? -1 : 0;
}

function match(r: Responses, lookup: StanceLookup): MatchResult {
  let weighted = 0;
  let totalWeight = 0;
  let agree = 0;
  let disagree = 0;
  const details: MatchDetail[] = [];
  for (const q of questions) {
    const user = r.answers[q.id];
    if (user === null || user === undefined) continue;
    const stance = lookup(q);
    if (!stance) continue;
    const weight = r.important[q.id] ? 2 : 1;
    const agreement = agreementBetween(user, stance.v);
    weighted += agreement * weight;
    totalWeight += weight;
    const su = sideOf(user);
    const so = sideOf(stance.v);
    if (su === so) agree += 1;
    else if (su !== 0 && so !== 0) disagree += 1;
    details.push({ question: q, user, other: stance.v, agreement, weight, origin: stance.origin, note: stance.note });
  }
  return {
    pct: totalWeight === 0 ? 0 : Math.round((weighted / totalWeight) * 100),
    compared: details.length,
    agree,
    disagree,
    details,
  };
}

export const partyLookup =
  (id: PartyId): StanceLookup =>
  (q) => {
    const s = q.stances[id];
    return s ? { v: s.v, note: s.note, origin: 'party' } : undefined;
  };

export const politicianLookup =
  (p: Politician): StanceLookup =>
  (q) => {
    const rec = p.records.find((r) => r.questionId === q.id);
    if (rec) return { v: rec.v, note: rec.note, origin: 'record' };
    const s = q.stances[p.party];
    return s ? { v: s.v, note: s.note, origin: 'party' } : undefined;
  };

/** Minimum number of compared statements before we rank a smaller party or its leader. */
export const MIN_COMPARED = 6;

export interface PartyMatch extends MatchResult {
  party: Party;
  position: Position;
  distance: number;
}

export function partyMatches(r: Responses, you: Position): PartyMatch[] {
  return parties
    .map((party) => {
      const m = match(r, partyLookup(party.id));
      const position = partyPosition(party.id);
      const distance = Math.hypot(position.economic - you.economic, position.social - you.social);
      return { ...m, party, position, distance };
    })
    .sort((a, b) => b.pct - a.pct || a.distance - b.distance);
}

export interface PoliticianMatch extends MatchResult {
  politician: Politician;
  party: Party;
  /** Number of their own sourced records you could be compared on. */
  recordsCompared: number;
  recordsAgreed: number;
}

export function politicianMatches(r: Responses): PoliticianMatch[] {
  const order = (p: Politician) => politicians.indexOf(p);
  return politicians
    .map((p) => {
      const m = match(r, politicianLookup(p));
      const recordDetails = m.details.filter((d) => d.origin === 'record');
      return {
        ...m,
        politician: p,
        party: partyById[p.party],
        recordsCompared: recordDetails.length,
        recordsAgreed: recordDetails.filter((d) => sideOf(d.user) === sideOf(d.other)).length,
      };
    })
    .sort(
      (a, b) =>
        b.pct - a.pct ||
        b.recordsAgreed - a.recordsAgreed ||
        b.recordsCompared - a.recordsCompared ||
        order(a.politician) - order(b.politician),
    );
}

// ───────────────────────────────────── By topic ─────────────────────────────────────

export interface TopicBreakdown {
  topicId: TopicId;
  answered: number;
  total: number;
  byParty: { party: Party; pct: number; compared: number }[];
  closest?: Party;
}

export function topicBreakdown(r: Responses): TopicBreakdown[] {
  return topics.map((t) => {
    const qs = questions.filter((q) => q.topic === t.id);
    const answered = qs.filter((q) => r.answers[q.id] !== null && r.answers[q.id] !== undefined).length;
    const scoped: Responses = {
      answers: Object.fromEntries(qs.map((q) => [q.id, r.answers[q.id] ?? null])),
      important: r.important,
    };
    const byParty = mainParties
      .map((party) => {
        const m = match(scoped, partyLookup(party.id));
        return { party, pct: m.pct, compared: m.compared };
      })
      .filter((x) => x.compared > 0);
    const closest = [...byParty].sort((a, b) => b.pct - a.pct)[0];
    return { topicId: t.id, answered, total: qs.length, byParty, closest: answered > 0 ? closest?.party : undefined };
  });
}

// ─────────────────────────────── Why you landed here ───────────────────────────────

export interface Contribution {
  question: Question;
  answer: Likert;
  /** −2…+2 on the axis: negative = left / liberty / Singaporeans-first. */
  push: number;
}

export function contributions(r: Responses, axis: AxisId): Contribution[] {
  return axisQuestions[axis]
    .filter((q) => r.answers[q.id] !== null && r.answers[q.id] !== undefined && r.answers[q.id] !== 0)
    .map((q) => ({ question: q, answer: r.answers[q.id] as Likert, push: (r.answers[q.id] as Likert) * q.dir }))
    .sort((a, b) => a.push - b.push);
}

// ─────────────────────────────────── Global map ───────────────────────────────────

/** Least-squares fit y = a + b·x. */
function fit(points: [number, number][]): { a: number; b: number } {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p[0], 0) / n;
  const my = points.reduce((s, p) => s + p[1], 0) / n;
  const sxx = points.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  const sxy = points.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0);
  const b = sxx === 0 ? 0 : sxy / sxx;
  return { a: my - b * mx, b };
}

/**
 * Translate a Singapore-compass position onto the Global Party Survey scales,
 * using the Singapore parties that appear in both as anchors.
 */
export const globalMapping = (() => {
  const anchors = mainParties.filter((p) => p.gps);
  const econ = fit(anchors.map((p) => [partyPosition(p.id).economic, p.gps!.economic]));
  const social = fit(anchors.map((p) => [partyPosition(p.id).social, p.gps!.social]));
  return { anchors: anchors.map((p) => p.id), econ, social };
})();

export function toGlobal(pos: Pick<Position, 'economic' | 'social'>): { economic: number; social: number } {
  return {
    economic: round1(clamp(globalMapping.econ.a + globalMapping.econ.b * pos.economic, 0, 10)),
    social: round1(clamp(globalMapping.social.a + globalMapping.social.b * pos.social, 0, 10)),
  };
}

export function nearestGlobalParties(g: { economic: number; social: number }, n = 3) {
  return globalParties
    .map((p) => ({ party: p, distance: Math.hypot(p.economic - g.economic, p.social - g.social) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, n);
}

// ─────────────────────────────────── Summary ───────────────────────────────────

export function answeredCount(r: Responses): number {
  return questions.filter((q) => r.answers[q.id] !== null && r.answers[q.id] !== undefined).length;
}

export function getQuestion(id: string): Question | undefined {
  return questionById[id];
}
