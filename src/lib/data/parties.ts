import type { Party, PartyId } from './types';
import { S } from './sources';

/**
 * Parties covered by the quiz.
 *
 * Main parties (PAP, WP, PSP, SDP) have documented positions on nearly every
 * statement and are plotted on the compass. Other parties that published GE2025
 * manifestos are matched only on the statements where they stated a position.
 *
 * `gps` = expert placement from the Global Party Survey 2019 (Norris 2020),
 * 0–10 scales: economic = V11 (0 = more public spending, 10 = lower taxes) and
 * social = V6 (0 = liberal, 10 = conservative). Used to anchor the world map.
 * PSP (founded 2019) was not surveyed. Smaller parties were surveyed, but their
 * tax-cutting platforms place them oddly on the spending axis, so they are not
 * used as anchors or plotted on the world map.
 */
export const parties: Party[] = [
  {
    id: 'pap',
    name: 'People’s Action Party',
    short: 'PAP',
    tier: 'main',
    founded: 1954,
    leader: 'Lawrence Wong',
    leaderRole: 'Secretary-General and Prime Minister',
    description:
      'Singapore’s governing party since 1959. Stresses economic growth, fiscal prudence, targeted rather than universal welfare, strong institutions and social order.',
    ge2025: 'Won 87 of 97 seats with 65.6% of the vote, up from 61.2% in 2020.',
    website: 'https://www.pap.org.sg',
    manifesto: S.papManifesto,
    logo: '/parties/pap.png',
    gps: { economic: 5.3, social: 8.85 },
  },
  {
    id: 'wp',
    name: 'Workers’ Party',
    short: 'WP',
    tier: 'main',
    founded: 1957,
    leader: 'Pritam Singh',
    leaderRole: 'Secretary-General',
    description:
      'Singapore’s main opposition party and the only one in Parliament. Casts itself as a “loyal opposition” pushing for checks on power, a national minimum wage and a stronger safety net.',
    ge2025:
      'Kept all 10 seats (Aljunied, Sengkang, Hougang) and took both NCMP seats. Pritam Singh was removed as Leader of the Opposition in January 2026; the post is vacant.',
    website: 'https://www.wp.sg',
    manifesto: S.wpManifesto,
    logo: '/parties/wp.png',
    gps: { economic: 2.72, social: 5.73 },
  },
  {
    id: 'psp',
    name: 'Progress Singapore Party',
    short: 'PSP',
    tier: 'main',
    founded: 2019,
    leader: 'Leong Mun Wai',
    leaderRole: 'Secretary-General (founder and chairman: Tan Cheng Bock)',
    description:
      'Founded by former PAP MP Tan Cheng Bock. Focuses on the cost of living, housing affordability, “Singaporeans first” jobs policy and government accountability.',
    ge2025: 'Won no seats; its best result was 40.0% in West Coast–Jurong West GRC. Lost the two NCMP seats it held from 2020.',
    website: 'https://psp.org.sg',
    manifesto: S.pspManifesto,
    logo: '/parties/psp.png',
  },
  {
    id: 'sdp',
    name: 'Singapore Democratic Party',
    short: 'SDP',
    tier: 'main',
    founded: 1980,
    leader: 'Chee Soon Juan',
    leaderRole: 'Secretary-General (chairman: Paul Tambyah)',
    description:
      'Long-standing opposition party with one of the most detailed alternative programmes — single-payer healthcare, a minimum wage, cheaper non-open-market flats — and a strong civil-liberties record.',
    ge2025: 'Won no seats; Chee Soon Juan took 46.8% in Sembawang West SMC.',
    website: 'https://yoursdp.org',
    manifesto: S.sdpPolicy,
    logo: '/parties/sdp.png',
    gps: { economic: 2.83, social: 2.54 },
  },
  {
    id: 'rdu',
    name: 'Red Dot United',
    short: 'RDU',
    tier: 'other',
    founded: 2020,
    leader: 'Ravi Philemon',
    leaderRole: 'Secretary-General',
    description:
      'Formed in 2020 by former PSP members. Campaigns on transparency and proposes an unconditional “Citizens’ Dividend” cash payout.',
    ge2025: 'Contested four constituencies and won no seats; best result 26.2% in Nee Soon GRC.',
    manifesto: S.manifestoDb,
  },
  {
    id: 'spp',
    name: 'Singapore People’s Party',
    short: 'SPP',
    tier: 'other',
    founded: 1994,
    leader: 'Steve Chia',
    leaderRole: 'Secretary-General',
    description:
      'Long associated with veteran opposition MP Chiam See Tong. Proposes a living wage, higher taxes on top earners and an independent elections commission.',
    ge2025: 'Won no seats.',
    manifesto: S.manifestoDb,
  },
  {
    id: 'nsp',
    name: 'National Solidarity Party',
    short: 'NSP',
    tier: 'other',
    founded: 1987,
    leader: 'Spencer Ng',
    leaderRole: 'Secretary-General',
    description:
      'Centrist opposition party. Proposes abolishing GRCs, a Freedom of Information Act, zero GST on essentials and a living-wage framework.',
    ge2025: 'Won no seats.',
    manifesto: S.manifestoDb,
  },
  {
    id: 'ppp',
    name: 'People’s Power Party',
    short: 'PPP',
    tier: 'other',
    founded: 2015,
    leader: 'Goh Meng Seng',
    leaderRole: 'Secretary-General',
    description:
      'Nationalist, socially conservative party. Proposes capping the population at 6.5 million, reviewing CECA and writing a man–woman definition of marriage into the Constitution.',
    ge2025: 'Contested Ang Mo Kio and Tampines GRCs and won no seats.',
    manifesto: S.manifestoDb,
  },
];

export const partyById = Object.fromEntries(parties.map((p) => [p.id, p])) as Record<PartyId, Party>;
export const mainParties = parties.filter((p) => p.tier === 'main');
export const otherParties = parties.filter((p) => p.tier === 'other');
