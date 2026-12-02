/**
 * Local, on-device persistence only. Every access is wrapped so the app still
 * works in private browsing or when storage is blocked.
 */
import type { Responses } from './scoring';

const PROGRESS_KEY = 'sgpc.progress.v1';
const RESULT_KEY = 'sgpc.result.v1';

export interface Progress extends Responses {
  index: number;
  updatedAt: number;
}

function read<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — progress simply won't persist */
  }
}

function remove(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export const loadProgress = () => read<Progress>(PROGRESS_KEY);
export const saveProgress = (p: Progress) => write(PROGRESS_KEY, p);
export const clearProgress = () => remove(PROGRESS_KEY);

export const loadLastResult = () => read<string>(RESULT_KEY);
export const saveLastResult = (code: string) => write(RESULT_KEY, code);
export const clearLastResult = () => remove(RESULT_KEY);
