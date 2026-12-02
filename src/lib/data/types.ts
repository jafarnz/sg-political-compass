/**
 * Core data types for the quiz.
 *
 * Everything the app shows about a party or politician is stored as data
 * here, with a source, so it can be audited and updated without touching UI.
 */

export type PartyId = 'pap' | 'wp' | 'psp' | 'sdp' | 'rdu' | 'spp' | 'nsp' | 'ppp';

/** A response on the five-point scale. -2 = strongly disagree … +2 = strongly agree. */
export type Likert = -2 | -1 | 0 | 1 | 2;

/**
 * The three dimensions we measure.
 * - economic:  left (more state support & redistribution) ↔ right (self-reliance & market)
 * - social:    liberty (civil liberties & checks on power) ↔ authority (order & state control)
 * - openness:  Singaporeans-first ↔ open global hub
 */
export type AxisId = 'economic' | 'social' | 'openness';

export type TopicId =
  | 'tax'
  | 'economy'
  | 'work'
  | 'housing'
  | 'care'
  | 'immigration'
  | 'democracy'
  | 'rights'
  | 'society';

export interface Source {
  label: string;
  url: string;
}

export interface Stance {
  /** The position on the statement, on the same five-point scale users answer on. */
  v: Likert;
  /** One or two sentences explaining the position, in neutral language. */
  note: string;
  src?: Source;
}

export interface Question {
  /** Stable identifier. Never reuse an id for a different statement. */
  id: string;
  topic: TopicId;
  /** Which compass axis this statement measures. `null` = used for matching only. */
  axis: AxisId | null;
  /**
   * Which pole agreeing pushes you towards.
   * economic: +1 = right, -1 = left · social: +1 = authority, -1 = liberty ·
   * openness: +1 = open, -1 = Singaporeans-first.
   */
  dir: 1 | -1;
  statement: string;
  /** One line of context, always shown under the statement. */
  context: string;
  /** The neutral explainer: what the policy is today and why it is debated. */
  background: string;
  forArgs: string[];
  againstArgs: string[];
  /** Short phrases used to explain results, e.g. "favouring a legal wage floor". */
  agreeMeans: string;
  disagreeMeans: string;
  stances: Partial<Record<PartyId, Stance>>;
  sources: Source[];
}

export interface Party {
  id: PartyId;
  name: string;
  short: string;
  /** Main parties are plotted on the compass; others appear in match lists only. */
  tier: 'main' | 'other';
  founded: number;
  leader: string;
  leaderRole: string;
  description: string;
  ge2025: string;
  website?: string;
  manifesto?: Source;
  logo?: string;
  /** Global Party Survey 2019 expert placement (0–10; economic = spending vs taxes, social = liberal vs conservative). */
  gps?: { economic: number; social: number };
}

export interface PoliticianRecord {
  questionId: string;
  v: Likert;
  note: string;
  src: Source;
}

export interface Politician {
  id: string;
  name: string;
  party: PartyId;
  role: string;
  bio: string;
  photo: string;
  photoCredit: { author: string; license: string; source: string };
  /** Positions they have personally stated, voted for or championed — each sourced. */
  records: PoliticianRecord[];
}

export interface Topic {
  id: TopicId;
  label: string;
  short: string;
  blurb: string;
}
