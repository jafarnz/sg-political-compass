import Image from 'next/image';
import type { Politician } from '@/lib/data/types';
import { partyColor } from './party';

export function PoliticianPhoto({
  politician,
  size = 56,
  shape = 'circle',
  priority = false,
}: {
  politician: Politician;
  size?: number;
  shape?: 'circle' | 'portrait';
  priority?: boolean;
}) {
  const w = size;
  const h = shape === 'portrait' ? Math.round(size * 1.25) : size;
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden bg-surface-3 ${shape === 'circle' ? 'rounded-full' : 'rounded-xl'}`}
      style={{ width: w, height: h, boxShadow: `0 0 0 2px var(--surface), 0 0 0 3.5px ${partyColor(politician.party)}` }}
    >
      <Image
        src={politician.photo}
        alt={`Photo of ${politician.name}`}
        width={400}
        height={500}
        priority={priority}
        className="h-full w-full object-cover object-top"
      />
    </span>
  );
}
