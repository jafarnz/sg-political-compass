'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, RotateCcw, Star } from 'lucide-react';
import { questions } from '@/lib/data/questions';
import { topics, topicById } from '@/lib/data/topics';
import type { Likert } from '@/lib/data/types';
import type { Answer } from '@/lib/scoring';
import { encodeResponses } from '@/lib/encoding';
import { clearProgress, loadProgress, saveLastResult, saveProgress } from '@/lib/storage';
import { LikertScale } from './LikertScale';
import { Explainer } from './Explainer';

type AnswerState = Record<string, Answer | undefined>;

const AUTO_KEY = 'sgpc.autoadvance';

export function QuizClient() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [answers, setAnswers] = useState<AnswerState>({});
  const [important, setImportant] = useState<Record<string, boolean>>({});
  const [index, setIndex] = useState(0);
  const [resumed, setResumed] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const timer = useRef<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Restore saved progress.
  useEffect(() => {
    const saved = loadProgress();
    if (saved && Object.keys(saved.answers).length > 0) {
      setAnswers(saved.answers);
      setImportant(saved.important ?? {});
      setIndex(Math.min(saved.index, questions.length - 1));
      setResumed(true);
    }
    try {
      setAutoAdvance(localStorage.getItem(AUTO_KEY) !== 'off');
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveProgress({
      answers: answers as Record<string, Answer>,
      important,
      index,
      updatedAt: Date.now(),
    });
  }, [answers, important, index, ready]);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const q = questions[index];
  const current = answers[q.id];
  const answeredCount = useMemo(() => questions.filter((x) => answers[x.id] !== undefined && answers[x.id] !== null).length, [answers]);
  const topicQs = questions.filter((x) => x.topic === q.topic);
  const posInTopic = topicQs.findIndex((x) => x.id === q.id) + 1;

  const finish = useCallback(
    (final: AnswerState) => {
      const code = encodeResponses({
        answers: Object.fromEntries(questions.map((x) => [x.id, final[x.id] ?? null])),
        important,
      });
      saveLastResult(code);
      clearProgress();
      router.push(`/results#r=${code}`);
    },
    [important, router],
  );

  const goTo = useCallback((i: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    setIndex(i);
    setResumed(false);
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const next = useCallback(
    (state: AnswerState = answers) => {
      if (index >= questions.length - 1) finish(state);
      else goTo(index + 1);
    },
    [answers, finish, goTo, index],
  );

  const choose = useCallback(
    (v: Likert, explore = false) => {
      const updated = { ...answers, [q.id]: v };
      setAnswers(updated);
      if (timer.current) window.clearTimeout(timer.current);
      if (autoAdvance && !explore) {
        if (timer.current) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => next(updated), 380);
      }
    },
    [answers, autoAdvance, next, q.id],
  );

  const skip = useCallback(() => {
    const updated = { ...answers, [q.id]: null };
    setAnswers(updated);
    next(updated);
  }, [answers, next, q.id]);

  const toggleImportant = useCallback(() => {
    setImportant((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
  }, [q.id]);

  const restart = () => {
    if (timer.current) window.clearTimeout(timer.current);
    clearProgress();
    setAnswers({});
    setImportant({});
    setIndex(0);
    setResumed(false);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
      const inScale = !!target?.closest('[role="radiogroup"]');
      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        choose((Number(e.key) - 3) as Likert);
      } else if (e.key === 's' || e.key === 'S' || e.key === '0') {
        e.preventDefault();
        skip();
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        toggleImportant();
      } else if (!inScale && e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault();
        goTo(index - 1);
      } else if (!inScale && (e.key === 'ArrowRight' || e.key === 'Enter') && current !== undefined) {
        if (e.key === 'Enter' && target?.tagName === 'BUTTON') return;
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, current, goTo, index, next, skip, toggleImportant]);

  const toggleAuto = () => {
    const v = !autoAdvance;
    setAutoAdvance(v);
    try {
      localStorage.setItem(AUTO_KEY, v ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  };

  if (!ready) {
    return <div className="mx-auto min-h-[70vh] max-w-3xl px-4" aria-busy="true" />;
  }

  const isImportant = !!important[q.id];
  const statementId = `statement-${q.id}`;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
      {/* Progress */}
      <div className="sticky top-14 z-30 -mx-4 border-b border-line bg-page/90 px-4 pb-3 pt-4 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex items-center justify-between gap-3 text-sm">
          <p className="text-ink-2">
            <span className="tabular font-semibold text-ink">{index + 1}</span>
            <span className="tabular"> / {questions.length}</span>
            <span className="mx-2 text-line-2">|</span>
            {topicById[q.topic].label}
          </p>
          <div className="flex items-center gap-1">
            <button type="button" onClick={restart} className="btn btn-ghost py-1.5 text-sm" title="Clear answers and start again">
              <RotateCcw size={15} aria-hidden /> <span className="hidden sm:inline">Start over</span>
            </button>
          </div>
        </div>
        <div className="mt-3 flex gap-1" aria-hidden>
          {topics.map((t) => {
            const qs = questions.filter((x) => x.topic === t.id);
            const done = qs.filter((x) => answers[x.id] !== undefined).length;
            const active = t.id === q.topic;
            return (
              <div key={t.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3" style={{ flexGrow: qs.length }}>
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ${active ? 'bg-accent' : 'bg-ink-3'}`}
                  style={{ width: `${(done / qs.length) * 100}%` }}
                />
              </div>
            );
          })}
        </div>
        <div
          className="sr-only"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={answeredCount}
          aria-label="Statements answered"
        />
      </div>

      {resumed && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm">
          <p className="text-ink-2">Welcome back — we kept your answers on this device.</p>
          <button type="button" onClick={restart} className="font-medium text-accent-text hover:underline">
            Start over instead
          </button>
        </div>
      )}

      {/* Statement */}
      <article key={q.id} className="animate-rise pt-10">
        <p className="eyebrow">
          {topicById[q.topic].label} · {posInTopic} of {topicQs.length}
        </p>
        <h1
          id={statementId}
          ref={headingRef}
          tabIndex={-1}
          className="display mt-4 text-[1.85rem] outline-none sm:text-[2.4rem]"
        >
          {q.statement}
        </h1>
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-2">{q.context}</p>

        <div className="mt-8">
          <LikertScale value={current ?? undefined} onChange={choose} labelledBy={statementId} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={toggleImportant}
            aria-pressed={isImportant}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
              isImportant ? 'border-ink bg-ink text-page' : 'border-line-2 text-ink-2 hover:border-ink-3 hover:text-ink'
            }`}
          >
            <Star size={15} aria-hidden fill={isImportant ? 'currentColor' : 'none'} />
            {isImportant ? 'Counts double' : 'This matters a lot to me'}
          </button>
          <button type="button" onClick={skip} className="btn btn-ghost text-sm">
            {current === null ? 'Skipped — skip again' : 'Skip this one'}
          </button>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="btn btn-secondary disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft size={16} aria-hidden /> Back
          </button>
          <label className="hidden cursor-pointer items-center gap-2 text-sm text-ink-3 sm:inline-flex">
            <input type="checkbox" checked={autoAdvance} onChange={toggleAuto} className="h-4 w-4 accent-[var(--ink)]" />
            Move on automatically
          </label>
          <button
            type="button"
            onClick={() => next()}
            disabled={current === undefined}
            className="btn btn-primary disabled:pointer-events-none disabled:opacity-40"
          >
            {index === questions.length - 1 ? 'See my results' : 'Next'} <ArrowRight size={16} aria-hidden />
          </button>
        </div>

        <div className="mt-10">
          <Explainer key={q.id} question={q} answer={current} />
        </div>

        <p className="mt-6 hidden text-center text-xs text-ink-3 lg:block">
          Keyboard: <kbd className="font-sans">1</kbd>–<kbd className="font-sans">5</kbd> to answer ·{' '}
          <kbd className="font-sans">S</kbd> skip · <kbd className="font-sans">I</kbd> matters a lot · <kbd className="font-sans">←</kbd>{' '}
          <kbd className="font-sans">→</kbd> move
        </p>
      </article>
    </div>
  );
}
