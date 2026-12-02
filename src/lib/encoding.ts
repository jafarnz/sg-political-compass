/**
 * Compact, URL-safe encoding of a set of answers, so results can be shared as a
 * link without any server or database. Nothing personal is stored anywhere.
 *
 * Format:  v1.<answers>.<important>
 *   answers   one character per question, in `questions` order:
 *             '0' = skipped, '1'…'5' = strongly disagree … strongly agree
 *   important the "matters a lot to me" flags as a bit string, in base-36 chunks
 */
import { questions } from './data/questions';
import type { Likert } from './data/types';
import type { Answer, Responses } from './scoring';

export const ENCODING_VERSION = 'v1';

export function encodeResponses(r: Responses): string {
  const answers = questions
    .map((q) => {
      const a = r.answers[q.id];
      return a === null || a === undefined ? '0' : String(a + 3);
    })
    .join('');
  const bits = questions.map((q) => (r.important[q.id] ? '1' : '0')).join('');
  // Chunk into 20-bit groups so each fits safely in a base-36 number.
  const chunks: string[] = [];
  for (let i = 0; i < bits.length; i += 20) {
    chunks.push(parseInt(bits.slice(i, i + 20).padEnd(20, '0'), 2).toString(36));
  }
  return `${ENCODING_VERSION}.${answers}.${chunks.join('-')}`;
}

export function decodeResponses(code: string): Responses | null {
  const parts = code.trim().split('.');
  if (parts.length < 2 || parts[0] !== ENCODING_VERSION) return null;
  const answerStr = parts[1];
  if (answerStr.length !== questions.length || !/^[0-5]+$/.test(answerStr)) return null;

  const answers: Record<string, Answer> = {};
  questions.forEach((q, i) => {
    const c = Number(answerStr[i]);
    answers[q.id] = c === 0 ? null : ((c - 3) as Likert);
  });

  const important: Record<string, boolean> = {};
  if (parts[2]) {
    const bits = parts[2]
      .split('-')
      .map((chunk) => {
        const n = parseInt(chunk, 36);
        return Number.isFinite(n) ? n.toString(2).padStart(20, '0').slice(-20) : '0'.repeat(20);
      })
      .join('');
    questions.forEach((q, i) => {
      if (bits[i] === '1') important[q.id] = true;
    });
  }
  return { answers, important };
}

/** Read a result code from a URL hash such as `#r=v1.…`. */
export function codeFromHash(hash: string): string | null {
  const h = hash.replace(/^#/, '');
  const params = new URLSearchParams(h);
  return params.get('r');
}
