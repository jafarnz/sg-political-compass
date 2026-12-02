import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="eyebrow">Page not found</p>
      <h1 className="display mt-3 text-4xl">There’s nothing here</h1>
      <p className="mt-4 text-ink-2">The page you were looking for doesn’t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-secondary">
          Home
        </Link>
        <Link href="/quiz" className="btn btn-primary">
          Take the quiz
        </Link>
      </div>
    </div>
  );
}
