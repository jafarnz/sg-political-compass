import Link from 'next/link';
import { LogoMark } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { SITE } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur supports-[backdrop-filter]:bg-page/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label={`${SITE.name} home`}>
          <LogoMark />
          <span className="hidden text-[0.95rem] sm:inline">{SITE.name}</span>
          <span className="text-[0.95rem] sm:hidden">{SITE.shortName}</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm" aria-label="Main">
          <Link href="/about" className="rounded-full px-3 py-2 text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink">
            Methodology
          </Link>
          <Link
            href="/quiz"
            className="hidden rounded-full px-3 py-2 font-medium text-ink transition-colors hover:bg-surface-2 sm:inline-flex"
          >
            Take the quiz
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
