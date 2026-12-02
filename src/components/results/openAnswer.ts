/**
 * Jump to a statement in "Every answer, explained" without touching the URL
 * hash (the hash holds the shareable result code).
 */
export const OPEN_EVENT = 'sgpc:open-answer';

export function openAnswer(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: id }));
}
