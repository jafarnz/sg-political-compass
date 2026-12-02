# Singapore Political Compass

Where do you stand in Singapore politics? Rate 35 statements drawn from real proposals by Singapore’s parties and
politicians, and see where you land — next to the PAP, Workers’ Party, PSP and SDP, the politicians whose records are
closest to your views, and parties around the world.

![Singapore Political Compass](public/og.png)

It is an independent, educational tool for seeing where your views sit **relative to** Singapore’s parties and
politicians. It is not voting advice and is not affiliated with any party.

## What’s in it

- **35 statements across nine topics** — taxes, reserves, jobs, housing, healthcare and retirement, immigration,
  democracy, rights and freedoms, society and values. Each is a live debate: a GE2025 manifesto proposal, a recent law,
  or a policy the government defends.
- **An explainer for every statement** — neutral background, the case for and against, and every party’s position with
  a short note and a source link. Party positions stay hidden until you answer, so they don’t sway you.
- **Your position on three dimensions** — economic (left ↔ right), governance (liberty ↔ authority) and openness
  (Singaporeans-first ↔ open hub) — plotted against the parties, with a plain-language archetype.
- **Why you landed there** — the specific answers that pulled you in each direction.
- **Party matches** — statement-by-statement agreement with the four main parties and four smaller ones, with where
  you agree and differ most.
- **Closest politicians** — 21 ministers, MPs and party leaders with photos, matched on their own sourced votes,
  speeches and proposals where they are on the record.
- **World map** — where you and Singapore’s parties sit among parties abroad, using the Global Party Survey 2019.
- **By topic** and **every answer explained** — your closest party on each issue, and each answer side by side with
  every party’s stance.
- **Sharing without a server** — results are encoded in the link (after the `#`), plus a downloadable share image.
- Light and dark themes, keyboard shortcuts, resume where you left off, accessible charts with table views.

## How the scoring works

Full details are on the site’s [methodology page](src/app/about/page.tsx) (`/about`).

- **Position.** Each answer (−2…+2) is multiplied by the statement’s direction (±1); your score on an axis is the
  average, scaled to −10…+10. Statements alternate direction so agreeing with everything lands near the centre.
  Parties are placed with the same formula; where a party has no public position it counts as neutral for placement.
- **Matching.** Per statement, agreement = 1 − |you − them| ÷ 4; statements you flag as important count double;
  skipped statements and missing positions are left out (the Wahl-O-Mat approach). Politicians use their own record
  where one exists and their party’s position otherwise.
- **World map.** Party placements come from the Global Party Survey 2019 (spending vs taxes; liberal vs conservative).
  Your position is translated using a linear fit between the PAP, WP and SDP’s positions on both maps.

## Project structure

```
src/
├── app/                      Pages (App Router): / · /quiz · /results · /about
├── components/
│   ├── compass/              SVG compass chart, label layout, table twin
│   ├── quiz/                 Quiz flow, answer scale, explainers, party stances
│   ├── results/              Results sections (position, why, parties, politicians, world, topics, answers)
│   ├── site/                 Header, footer, theme toggle, logo
│   └── ui/                   Party badges, politician photos, stance indicators, source links
└── lib/
    ├── data/                 ← all content lives here
    │   ├── questions.ts      Statements, explainers and party stances (with sources)
    │   ├── parties.ts        Parties, GE2025 results, survey anchors
    │   ├── politicians.ts    Politicians, roles, photo credits and sourced records
    │   ├── global.ts         International reference parties (Global Party Survey 2019)
    │   ├── sources.ts        Shared, verified source links
    │   └── topics.ts
    ├── scoring.ts            Positions, matches, topic breakdown, world-map mapping
    ├── encoding.ts           Shareable result codes
    └── labels.ts             Archetypes and wording
scripts/validate-data.ts      Data integrity checks and sanity tests
public/politicians/           Free-licensed portraits (credits on /about)
```

### Updating positions

Edit `src/lib/data/questions.ts` (party stances) or `src/lib/data/politicians.ts` (individual records). Every
opposition stance and every politician record needs a source. Then run:

```bash
npm run check:data
```

This checks ids, values and sources, prints where every party lands, confirms that answering exactly like a party
ranks it first, that agreeing with everything stays near the centre, and that result links round-trip.

> The order of `questions` defines the result-link format. Append new statements at the end, and bump
> `ENCODING_VERSION` in `src/lib/encoding.ts` if the order ever changes.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # data checks + typecheck + lint
npm run build      # static export to ./out
```

## Deployment

The site is a fully static export — no server code, API routes or environment secrets.

- **Vercel:** works with the Git integration as is; pushes to `master` publish to production. Builds there use the
  project’s production domain for link previews.
- **Cloudflare Pages (Git integration):** set the build command to `npm run build` and the output directory to `out`.
  If the project was previously set up with `@cloudflare/next-on-pages`, update these two settings.
- **Cloudflare Pages (CLI):** `npm run deploy` builds and runs
  `wrangler pages deploy out --project-name=sg-political-compass`.
- Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.sg`) at build time to use a custom domain in link
  previews.

The same `out/` folder works on any static host.

## Privacy

No accounts, analytics, cookies or server. Answers are kept in the browser’s local storage so you can resume, and a
results link stores answers after the `#`, which browsers never send to a server.

## Sources and credits

- Party manifestos: [Workers’ Party](https://www.wp.sg/manifesto),
  [Progress Singapore Party](https://psp.org.sg/wp-content/uploads/2025/04/PSP-Manifesto-2025.pdf),
  [Singapore Democratic Party](https://yoursdp.org/policy/), [People’s Action Party](https://www.pap.org.sg/manifesto/);
  smaller parties via the [We, The Citizens GE2025 manifesto database](https://nerdykirst.notion.site/GE2025-Manifestos-by-We-The-Citizens-1d8622956d1980259069e6a2c3e2500b).
- Norris, Pippa (2020). *Global Party Survey, 2019*. Harvard Dataverse. https://doi.org/10.7910/DVN/WMGTNS
- Politicians’ photos: Wikimedia Commons, under the licences listed on `/about#credits`.
- Party logos are trademarks of their respective parties, used only for identification.

Positions last reviewed December 2026.

## License

Code: MIT. Photos remain under their individual Creative Commons or public-domain licences.
