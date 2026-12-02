'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Download, Link2, RotateCcw } from 'lucide-react';
import { drawShareCard, type ShareCardData } from '@/lib/shareImage';
import { clearProgress } from '@/lib/storage';

export function ShareBar({ data, code }: { data: ShareCardData; code: string }) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const link = () => `${window.location.origin}/results#r=${code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy this link to share your results:', link());
    }
  };

  const saveImage = async () => {
    setBusy(true);
    try {
      const canvas = await drawShareCard({ ...data, url: window.location.origin });
      const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, 'image/png'));
      if (!blob) return;
      const file = new File([blob], 'my-sg-political-compass.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'My Singapore Political Compass', url: link() });
          return;
        } catch {
          /* user cancelled or share failed — fall through to download */
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className="btn btn-secondary text-sm">
        {copied ? <Check size={16} aria-hidden /> : <Link2 size={16} aria-hidden />}
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      <button type="button" onClick={saveImage} disabled={busy} className="btn btn-secondary text-sm disabled:opacity-60">
        <Download size={16} aria-hidden /> {busy ? 'Preparing…' : 'Save image'}
      </button>
      <Link href="/quiz" onClick={() => clearProgress()} className="btn btn-ghost text-sm">
        <RotateCcw size={16} aria-hidden /> Retake
      </Link>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  );
}
