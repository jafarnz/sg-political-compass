import Link from 'next/link';
import { SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-ink-2 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-xl space-y-3">
          <p className="font-semibold text-ink">{SITE.name}</p>
          <p>
            An independent, non-partisan educational tool. It compares your views with the public positions of Singapore’s
            parties and politicians on selected issues. It is not affiliated with any party and is not voting advice.
          </p>
          <p className="text-ink-3">Positions last reviewed {SITE.updated}. Your answers never leave your device.</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <Link href="/quiz" className="hover:text-ink">
            Take the quiz
          </Link>
          <Link href="/about" className="hover:text-ink">
            Methodology &amp; sources
          </Link>
          <Link href="/about#positions" className="hover:text-ink">
            All party positions
          </Link>
          <Link href="/about#credits" className="hover:text-ink">
            Image credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
