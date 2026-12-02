'use client';

import { openAnswer } from './openAnswer';

export function AnswerLink({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={`#q-${id}`}
      onClick={(e) => {
        e.preventDefault();
        openAnswer(id);
      }}
      className={className}
    >
      {children}
    </a>
  );
}
