/**
 * Data integrity checks + a printout of where every party lands.
 * Run with: npm run check:data
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { questions } from '../src/lib/data/questions';
import { parties } from '../src/lib/data/parties';
import { politicians } from '../src/lib/data/politicians';
import { topics } from '../src/lib/data/topics';
import {
  AXES,
  axisQuestions,
  partyPosition,
  partyCoverage,
  partyMatches,
  politicianMatches,
  userPosition,
  globalMapping,
  toGlobal,
  type Responses,
} from '../src/lib/scoring';
import { decodeResponses, encodeResponses } from '../src/lib/encoding';
import type { Likert } from '../src/lib/data/types';

let failures = 0;
const fail = (msg: string) => {
  failures += 1;
  console.error(`  ✗ ${msg}`);
};

console.log('Integrity');
const ids = new Set<string>();
for (const q of questions) {
  if (ids.has(q.id)) fail(`duplicate question id ${q.id}`);
  ids.add(q.id);
  if (!topics.find((t) => t.id === q.topic)) fail(`${q.id}: unknown topic ${q.topic}`);
  if (q.forArgs.length < 2 || q.againstArgs.length < 2) fail(`${q.id}: needs at least two arguments each way`);
  for (const [pid, s] of Object.entries(q.stances)) {
    if (!parties.find((p) => p.id === pid)) fail(`${q.id}: unknown party ${pid}`);
    if (![-2, -1, 0, 1, 2].includes(s!.v)) fail(`${q.id}/${pid}: invalid value ${s!.v}`);
    if (!s!.note.trim()) fail(`${q.id}/${pid}: empty note`);
    if (pid !== 'pap' && !s!.src) fail(`${q.id}/${pid}: opposition stance without a source`);
  }
  for (const main of ['pap', 'wp', 'psp', 'sdp'] as const) {
    if (!q.stances[main]) console.log(`  · ${q.id}: no documented ${main.toUpperCase()} stance`);
  }
}
for (const p of politicians) {
  if (!existsSync(join(process.cwd(), 'public', p.photo))) fail(`${p.id}: missing photo ${p.photo}`);
  for (const r of p.records) if (!ids.has(r.questionId)) fail(`${p.id}: record for unknown question ${r.questionId}`);
}

console.log('\nBalance (statements keyed each way)');
for (const axis of AXES) {
  const qs = axisQuestions[axis];
  console.log(`  ${axis.padEnd(9)} ${qs.length} statements: ${qs.filter((q) => q.dir === 1).length} keyed +, ${qs.filter((q) => q.dir === -1).length} keyed −`);
}

console.log('\nParty positions (−10…+10; economic + = right, social + = authority, openness + = open)');
for (const p of parties) {
  const pos = partyPosition(p.id);
  const cov = partyCoverage(p.id);
  console.log(
    `  ${p.short.padEnd(4)} econ ${String(pos.economic).padStart(5)} (${cov.economic}/${axisQuestions.economic.length})` +
      `  social ${String(pos.social).padStart(5)} (${cov.social}/${axisQuestions.social.length})` +
      `  open ${String(pos.openness).padStart(5)} (${cov.openness}/${axisQuestions.openness.length})`,
  );
}

console.log('\nGlobal mapping (fit on PAP, WP, SDP)');
console.log(`  economic: gps = ${globalMapping.econ.a.toFixed(2)} + ${globalMapping.econ.b.toFixed(3)} × sg`);
console.log(`  social:   gps = ${globalMapping.social.a.toFixed(2)} + ${globalMapping.social.b.toFixed(3)} × sg`);

// Personas: answer exactly as a party would → should match that party best.
console.log('\nPersona checks (answering exactly like a party should rank it first at 100%)');
for (const p of parties.filter((x) => x.tier === 'main')) {
  const answers: Record<string, Likert | null> = {};
  for (const q of questions) answers[q.id] = q.stances[p.id]?.v ?? null;
  const r: Responses = { answers, important: {} };
  const top = partyMatches(r, userPosition(r))[0];
  const pos = userPosition(r);
  const line = `  as ${p.short}: top = ${top.party.short} ${top.pct}%  position (${pos.economic}, ${pos.social}, ${pos.openness})`;
  if (top.party.id !== p.id || top.pct !== 100) fail(line);
  else console.log(line);
}

// Neutral persona
{
  const answers: Record<string, Likert | null> = {};
  for (const q of questions) answers[q.id] = 0;
  const r: Responses = { answers, important: {} };
  const pos = userPosition(r);
  console.log(`  all-neutral: position (${pos.economic}, ${pos.social}, ${pos.openness}) → global ${JSON.stringify(toGlobal(pos))}`);
  if (pos.economic !== 0 || pos.social !== 0 || pos.openness !== 0) fail('all-neutral persona should sit at the origin');
}

// Acquiescence check: agreeing with everything should not land in a corner.
{
  const answers: Record<string, Likert | null> = {};
  for (const q of questions) answers[q.id] = 2;
  const pos = userPosition({ answers, important: {} });
  console.log(`  agree-with-everything: position (${pos.economic}, ${pos.social}, ${pos.openness})`);
  if (Math.abs(pos.economic) > 2.5 || Math.abs(pos.social) > 2.5) fail('agreeing with everything should stay near the centre');
}

// Politician sanity: answering like Chee Soon Juan's record + SDP line should rank him first.
{
  const chee = politicians.find((p) => p.id === 'chee-soon-juan')!;
  const answers: Record<string, Likert | null> = {};
  for (const q of questions) {
    const rec = chee.records.find((r) => r.questionId === q.id);
    answers[q.id] = rec ? rec.v : (q.stances.sdp?.v ?? null);
  }
  const top = politicianMatches({ answers, important: {} })[0];
  console.log(`  as Chee Soon Juan: top politician = ${top.politician.name} ${top.pct}%`);
  if (top.politician.id !== 'chee-soon-juan') fail('Chee persona should match Chee first');
}

// Encoding round-trip
{
  const answers: Record<string, Likert | null> = {};
  const important: Record<string, boolean> = {};
  questions.forEach((q, i) => {
    answers[q.id] = i % 6 === 5 ? null : ((((i * 7) % 5) - 2) as Likert);
    if (i % 4 === 0) important[q.id] = true;
  });
  const code = encodeResponses({ answers, important });
  const back = decodeResponses(code)!;
  const ok =
    questions.every((q) => back.answers[q.id] === answers[q.id]) &&
    questions.every((q) => Boolean(back.important[q.id]) === Boolean(important[q.id]));
  console.log(`\nEncoding round-trip: ${ok ? 'ok' : 'FAILED'} (${code.length} chars)`);
  if (!ok) fail('encoding round-trip mismatch');
}

console.log(failures ? `\n${failures} problem(s) found.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
