import type { Metadata } from 'next';
import { ResultsClient } from '@/components/results/ResultsClient';

export const metadata: Metadata = {
  title: 'Your results',
  description: 'Where you stand on Singapore politics, which parties and politicians are closest to your views, and why.',
  robots: { index: false },
};

export default function ResultsPage() {
  return <ResultsClient />;
}
