import Image from 'next/image';
import type { Party, PartyId } from '@/lib/data/types';

const MAIN: PartyId[] = ['pap', 'wp', 'psp', 'sdp'];

/** CSS colour for a party's identity mark. Smaller parties share a neutral grey. */
export function partyColor(id: PartyId): string {
  return MAIN.includes(id) ? `var(--party-${id})` : 'var(--party-other)';
}

/** A small filled swatch that carries party identity next to text (text itself stays ink). */
export function PartySwatch({ id, className = '' }: { id: PartyId; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${className}`}
      style={{ background: partyColor(id) }}
    />
  );
}

/** Logo inside a neutral disc, or the party's initials for parties without a bundled logo. */
export function PartyBadge({ party, size = 40 }: { party: Party; size?: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-white"
      style={{ width: size, height: size, boxShadow: `inset 0 0 0 2px ${partyColor(party.id)}` }}
    >
      {party.logo ? (
        <Image
          src={party.logo}
          alt=""
          width={size}
          height={size}
          loading="eager"
          className="object-contain"
          style={{ width: size * 0.62, height: size * 0.62 }}
        />
      ) : (
        <span className="font-semibold text-[#15171a]" style={{ fontSize: size * 0.3 }}>
          {party.short}
        </span>
      )}
    </span>
  );
}
