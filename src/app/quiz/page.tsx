import type { Metadata } from 'next';
import { QuizClient } from '@/components/quiz/QuizClient';

export const metadata: Metadata = {
  title: 'The quiz',
  description: 'Rate 35 statements on Singapore policy, each with a neutral explainer and the arguments on both sides.',
};

export default function QuizPage() {
  return <QuizClient />;
}
