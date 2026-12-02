import type { Question } from './types';
import { S } from './sources';

/**
 * The 35 statements, grouped by topic.
 *
 * Writing rules:
 * - Each statement is a real proposal or position from Singapore politics.
 * - Statements alternate direction within each axis so that agreeing with
 *   everything does not push anyone to one corner (acquiescence bias).
 * - Party stances use the same five-point scale as users. A missing stance
 *   means we found no clear public position; it is never guessed.
 *
 * ORDER MATTERS: the order of this array is used to encode shareable result
 * links. Append new questions at the end and bump ENCODING_VERSION if the
 * order ever has to change.
 */
export const questions: Question[] = [
  // ───────────────────────────── Taxes & cost of living ─────────────────────────────
  {
    id: 'gst-hike',
    topic: 'tax',
    axis: 'economic',
    dir: 1,
    statement: 'Raising the GST from 7% to 9% was the right way to pay for healthcare and support for an ageing population.',
    context: 'GST rose to 8% in 2023 and 9% in 2024. The government says no further rise is needed before 2030.',
    background:
      'The Goods and Services Tax is charged on most purchases. The government raised it in two steps, arguing that spending on healthcare and eldercare will keep climbing as Singapore ages, and that a broad tax on consumption is a stable way to pay for it. To soften the impact it made GST Vouchers permanent and added an Assurance Package of cash and vouchers. Opposition parties voted against the increase and proposed other ways to raise the money.',
    forArgs: [
      'A broad tax on spending is stable and hard to avoid — tourists and wealthy consumers pay it too.',
      'Healthcare and eldercare costs will keep rising and need a dependable source of revenue.',
      'GST Vouchers and the Assurance Package offset much of the extra cost for lower-income households.',
    ],
    againstArgs: [
      'GST takes a bigger share of income from poorer households than from richer ones.',
      'The rise landed during a period of high inflation, adding to cost-of-living pressure.',
      'The money could come from taxing wealth, or from drawing more on the reserves’ investment returns.',
    ],
    agreeMeans: 'favouring a broad consumption tax to fund rising social spending',
    disagreeMeans: 'preferring wealth taxes or the reserves over a higher GST',
    stances: {
      pap: {
        v: 2,
        note: 'Raised GST in two steps, saying it was needed for healthcare and an ageing population; then-Finance Minister Lawrence Wong said no further rise would be needed before 2030.',
        src: S.gst2030,
      },
      wp: {
        v: -2,
        note: 'Voted against the increase. Proposes alternatives: a net wealth tax on the top 1%, raising the share of reserve returns spent to 60%, and counting some land-sale revenue as current revenue.',
        src: S.wpManifesto,
      },
      psp: {
        v: -2,
        note: 'Opposed the increase in 2022 and campaigned in GE2025 to cut GST back to 7%, arguing Singapore’s reserves are strong enough.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Campaigned to cut GST and remove it from essentials such as food and medicine.',
        src: S.sdpPolicy,
      },
      spp: {
        v: -1,
        note: 'Proposes halting GST increases unless the Budget runs sustained deficits.',
        src: S.manifestoDb,
      },
    },
    sources: [S.irasGst, S.gst2030],
  },
  {
    id: 'gst-essentials',
    topic: 'tax',
    axis: 'economic',
    dir: -1,
    statement: 'Basic necessities such as rice, cooking oil and infant formula should be exempted from GST.',
    context: 'Singapore charges one GST rate on almost everything, including groceries. Many countries exempt food staples.',
    background:
      'Unlike many countries with a value-added tax, Singapore has very few exemptions: residential property and most financial services are exempt, and the government absorbs GST on subsidised healthcare and education, but groceries are taxed at the full rate. The government argues exemptions mostly benefit higher-income households, who spend more in total, and that targeted GST Vouchers help lower-income families more for the same cost. Opposition parties say an exemption on staples is simple, visible relief at the checkout.',
    forArgs: [
      'Relief arrives at the checkout for everyone — no forms or eligibility rules.',
      'Food makes up a bigger share of spending for lower-income households, so they gain most proportionally.',
      'Price thresholds (as PSP proposes) could keep premium versions taxed.',
    ],
    againstArgs: [
      'Wealthier households spend more on groceries in dollar terms, so they get more of the tax break.',
      'Exemptions complicate the tax system and invite disputes over what counts as “essential”.',
      'Targeted vouchers deliver more help to those who need it for the same cost.',
    ],
    agreeMeans: 'favouring universal relief through tax exemptions',
    disagreeMeans: 'favouring a simple GST with targeted rebates',
    stances: {
      pap: {
        v: -2,
        note: 'Keeps a single rate with almost no exemptions, arguing they help richer households more; offsets GST for lower-income households through permanent GST Vouchers instead.',
        src: S.irasGst,
      },
      wp: { v: 2, note: 'Proposes exempting more essential goods from GST, including basic food items.', src: S.wpManifesto },
      psp: {
        v: 2,
        note: 'Proposes exempting water, rice, eggs, cooking oil, flour and infant formula, with price thresholds so luxury versions stay taxed.',
        src: S.pspManifesto,
      },
      sdp: { v: 2, note: 'Calls for GST to be removed from essentials such as food and medicine.', src: S.sdpPolicy },
      nsp: { v: 2, note: 'Proposes zero GST on essential items and baby supplies.', src: S.manifestoDb },
      ppp: {
        v: 2,
        note: 'Proposes exempting fresh food, groceries, water and healthcare from GST.',
        src: S.manifestoDb,
      },
    },
    sources: [S.irasGst],
  },
  {
    id: 'wealth-tax',
    topic: 'tax',
    axis: 'economic',
    dir: -1,
    statement: 'Singapore should tax the very wealthy more — for example through a wealth tax or by bringing back estate duty.',
    context: 'Estate duty was abolished in 2008. The top income-tax rate rose to 24% in 2024.',
    background:
      'Singapore taxes income progressively, with a top rate of 24% on income above $1 million, and has raised taxes on high-value homes and luxury cars. It has no tax on net wealth, capital gains or inheritances. The government says wealth is hard to value and easy to move abroad, so it prefers to tax wealth through property. Opposition parties argue that the richest should contribute more, especially as wealth becomes more concentrated.',
    forArgs: [
      'Wealth is far more unequal than income, and much of it grows untaxed.',
      'It could fund social spending without raising GST on everyone.',
      'Many advanced economies tax large inheritances.',
    ],
    againstArgs: [
      'Wealth is hard to value, and mobile capital may simply leave Singapore.',
      'It could weaken Singapore’s position as a financial and wealth-management hub.',
      'Property taxes already target wealth in a way that is hard to avoid.',
    ],
    agreeMeans: 'favouring more redistribution from the wealthiest',
    disagreeMeans: 'favouring low taxes on capital to keep wealth and investment here',
    stances: {
      pap: {
        v: -1,
        note: 'Raised property, luxury-car and top income-tax rates, but rejects a net wealth tax: Lawrence Wong said in 2022 it “is not easy to implement effectively” and wealth can easily move away.',
        src: S.wongWealthTax,
      },
      wp: { v: 2, note: 'Proposes a net wealth tax of 0.5–2% on the assets of the top 1% of wealth holders.', src: S.wpManifesto },
      psp: {
        v: 1,
        note: 'Argues the GST Voucher scheme could be funded through “more progressive taxes, such as estate duty or a wealth tax”.',
        src: S.pspManifesto,
      },
      sdp: { v: 2, note: 'Proposes raising income tax for the top 1% and reinstating estate duty.', src: S.sdpPolicy },
      spp: {
        v: 2,
        note: 'Proposes higher income tax on the top 2% of earners and reintroducing estate duty for the ultra-rich.',
        src: S.manifestoDb,
      },
      nsp: { v: 1, note: 'Proposes progressive property taxes on people who own multiple properties.', src: S.manifestoDb },
      ppp: {
        v: 1,
        note: 'Proposes capital-gains taxes on foreign buyers and on Singaporeans’ third and subsequent properties.',
        src: S.manifestoDb,
      },
    },
    sources: [S.leeWealthTax, S.wongWealthTax],
  },

  // ─────────────────────────── Reserves, business & climate ───────────────────────────
  {
    id: 'reserves',
    topic: 'economy',
    axis: 'economic',
    dir: -1,
    statement: 'The government should be allowed to spend more of the returns from Singapore’s national reserves on today’s needs.',
    context: 'Each year the Budget can use up to 50% of the expected long-term returns on the reserves.',
    background:
      'Singapore’s reserves are managed by GIC, MAS and Temasek. The Constitution protects past reserves, and under the Net Investment Returns Contribution (NIRC) framework the government may spend up to half of the expected long-term real returns each year — now one of the largest sources of Budget revenue. The rest is reinvested so the reserves keep pace with the economy. The government says this protects future generations and keeps a buffer for crises such as COVID-19, when past reserves were drawn on. Opposition parties argue a slightly higher share could fund today’s needs without touching the principal.',
    forArgs: [
      'The reserves are large; a modestly higher share would still leave the principal untouched.',
      'It could pay for healthcare or cost-of-living support instead of a higher GST.',
      'Today’s citizens helped build the reserves too.',
    ],
    againstArgs: [
      'Reinvesting half the returns lets the reserves keep growing for future generations.',
      'A strong buffer let Singapore fund its COVID-19 response without borrowing.',
      'Once the share is raised, it may be hard to stop it rising again.',
    ],
    agreeMeans: 'favouring more spending today from the reserves’ returns',
    disagreeMeans: 'favouring prudent saving for future generations',
    stances: {
      pap: {
        v: -2,
        note: 'Holds to the 50% cap and the constitutional protection of past reserves, to keep them growing for future generations and as a crisis buffer.',
        src: S.mofReserves,
      },
      wp: {
        v: 2,
        note: 'Proposes raising the share from 50% to 60%, and booking the first nine years of land-sale revenue as current revenue.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Proposes counting land-sale proceeds as revenue spread over each lease, and argues Singapore’s roughly $1.2 trillion in reserves can support cutting GST.',
        src: S.pspManifesto,
      },
    },
    sources: [S.mofReserves],
  },
  {
    id: 'glcs',
    topic: 'economy',
    axis: 'economic',
    dir: 1,
    statement:
      'The government should reduce its ownership of big companies through Temasek and government-linked companies, leaving more room for private firms.',
    context: 'Through Temasek, the state is a major shareholder in companies such as Singtel, SIA and DBS.',
    background:
      'Government-linked companies (GLCs) are a distinctive feature of Singapore’s economy. Temasek, the state investment company, holds large stakes in many of the country’s biggest firms, and its returns feed into the Budget through the reserves framework. Supporters see this as a source of national wealth and stability; critics argue GLCs crowd out local entrepreneurs and blur the line between government and business. The SDP goes furthest, proposing to wind down Temasek and GLCs to make room for small and medium enterprises.',
    forArgs: [
      'Private firms and SMEs would face less competition from state-backed giants.',
      'It separates government from business and reduces conflicts of interest.',
      'Markets, not the state, are usually better at allocating capital.',
    ],
    againstArgs: [
      'Temasek’s returns help fund the Budget through the reserves.',
      'State ownership keeps strategic firms — the national airline, telecoms, banks — anchored in Singapore.',
      'Many GLCs are well run and compete on commercial terms.',
    ],
    agreeMeans: 'favouring a smaller state role in business',
    disagreeMeans: 'favouring the state as a major investor and owner',
    stances: {
      pap: {
        v: -1,
        note: 'Maintains that Temasek and GIC run commercially at arm’s length, with their returns supporting the Budget; has no plans to divest.',
        src: S.mofReserves,
      },
      sdp: {
        v: 2,
        note: 'Proposes eliminating government-linked companies and Temasek Holdings to grow SMEs, and making GIC independent and transparent.',
        src: S.sdpPolicy,
      },
      nsp: {
        v: 1,
        note: 'Proposes a “Homegrown SMEs First” policy to redirect support away from a GLC-dominated economy.',
        src: S.manifestoDb,
      },
    },
    sources: [S.mofReserves, S.sdpPolicy],
  },
  {
    id: 'climate',
    topic: 'economy',
    axis: null,
    dir: 1,
    statement: 'Singapore should move faster on climate change — for example by reaching net-zero emissions well before 2050 — even if it raises costs.',
    context: 'Singapore targets net zero by 2050. The carbon tax rose to $45 a tonne in 2026 and is planned to reach $50–80 by 2030.',
    background:
      'Singapore generates most of its electricity from imported natural gas and has few renewable options of its own, so it plans to cut emissions through a rising carbon tax, solar power, low-carbon electricity imports from the region and new technologies — it is also studying nuclear power. Some parties want faster or tougher action; others argue the carbon tax mainly raises prices for households and businesses.',
    forArgs: [
      'Singapore is highly exposed to rising sea levels and extreme heat.',
      'Moving early can position Singapore in growing green industries.',
      'As a wealthy country, it can afford to lead.',
    ],
    againstArgs: [
      'Singapore produces a tiny share of global emissions and has few renewable options.',
      'Faster action could raise electricity bills and the cost of living.',
      'New technologies may make deep cuts cheaper later.',
    ],
    agreeMeans: 'favouring faster climate action despite the costs',
    disagreeMeans: 'favouring the current, gradual path',
    stances: {
      pap: {
        v: -1,
        note: 'Sticks to net zero by 2050 with a carbon tax rising in steps to $50–80 a tonne by 2030, while exploring options such as nuclear energy.',
        src: S.nccsCarbonTax,
      },
      wp: {
        v: 1,
        note: 'Proposes higher corrective taxes on carbon and tracking climate goals in a national scorecard beyond GDP.',
        src: S.wpManifesto,
      },
      sdp: {
        v: 2,
        note: 'Calls for higher taxes on fossil fuels, a shift to renewable energy and stronger commitments under the Paris Agreement.',
        src: S.sdpPolicy,
      },
      rdu: {
        v: 2,
        note: 'Proposes bringing net zero forward to 2035 and replacing the carbon tax with enforceable emission limits on big emitters.',
        src: S.manifestoDb,
      },
      spp: { v: 1, note: 'Proposes electrifying all public buses by 2033 instead of 2040.', src: S.manifestoDb },
      nsp: {
        v: 1,
        note: 'Proposes mandatory solar panels on new HDB blocks by 2030 and a Green Transition Fund.',
        src: S.manifestoDb,
      },
      ppp: { v: -2, note: 'Proposes removing the carbon tax.', src: S.manifestoDb },
    },
    sources: [S.nccsCarbonTax],
  },

  // ──────────────────────────────────── Jobs & wages ────────────────────────────────────
  {
    id: 'minimum-wage',
    topic: 'work',
    axis: 'economic',
    dir: -1,
    statement: 'Singapore should have a national minimum wage that covers all workers.',
    context: 'There is no universal minimum wage. Instead, Progressive Wage Model ladders set pay floors in specific sectors.',
    background:
      'The Progressive Wage Model sets mandatory wage ladders, tied to training, in sectors such as cleaning, security, landscaping, retail, food services and waste management. It works alongside Workfare payments that top up low wages and a Local Qualifying Salary that firms must pay their local staff if they want to hire foreign workers. The government says this approach lifts pay without pricing workers out of jobs. Opposition parties want a single legal floor for everyone, though they differ on the level — from about $1,500 to $2,250 a month.',
    forArgs: [
      'A clear legal floor protects workers in every sector, not only covered ones.',
      'International studies suggest a moderate minimum wage has little effect on employment.',
      'It reduces reliance on government top-ups to make low pay liveable.',
    ],
    againstArgs: [
      'A single national rate could price some workers, especially older ones, out of jobs.',
      'Sector ladders tie pay rises to skills and productivity.',
      'The level could become a political bidding war at every election.',
    ],
    agreeMeans: 'favouring a legal wage floor for all workers',
    disagreeMeans: 'favouring the sector-by-sector Progressive Wage Model',
    stances: {
      pap: {
        v: -2,
        note: 'Prefers the sector-based Progressive Wage Model with Workfare top-ups, arguing it raises low wages faster without costing jobs; ministers have warned a headline figure could become politicised.',
        src: S.momPwm,
      },
      wp: {
        v: 2,
        note: 'Proposes a statutory national minimum wage of $1,600 a month for full-time work, reviewed by the National Wages Council.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Proposes a Minimum Living Wage of $2,250 a month (about $1,800 take-home) for all resident workers.',
        src: S.pspManifesto,
      },
      sdp: { v: 2, note: 'Proposes legislating a national minimum wage.', src: S.sdpPolicy },
      spp: { v: 2, note: 'Proposes a living wage of around $1,500 a month.', src: S.manifestoDb },
      nsp: { v: 2, note: 'Proposes a minimum living wage indexed to the cost of living.', src: S.manifestoDb },
    },
    sources: [S.momPwm],
  },
  {
    id: 'redundancy-insurance',
    topic: 'work',
    axis: 'economic',
    dir: -1,
    statement: 'Workers and employers should pay into a compulsory insurance scheme that replaces part of a worker’s salary if they are retrenched.',
    context: 'Since 2025, retrenched lower- and middle-income workers can get up to $6,000 over six months from the government if they actively look for work.',
    background:
      'The SkillsFuture Jobseeker Support scheme, paid from general taxes, supports residents who lose their jobs involuntarily and earned up to $5,000 a month, provided they take part in job-search and training activities. The Workers’ Party wants a contribution-based redundancy insurance scheme instead: retrenched workers would receive 40% of their last salary (capped) for up to six months, funded by premiums from employers and employees totalling 0.1% of salary.',
    forArgs: [
      'Insurance pays out as an earned right, without means-testing.',
      'Linking payouts to previous salary better protects middle-income workers.',
      'Pooling risk across all workers is cheap — the WP estimates 0.1% of salary.',
    ],
    againstArgs: [
      'Compulsory premiums raise the cost of hiring and cut take-home pay.',
      'Generous payouts could reduce the urgency to find a new job.',
      'Taxpayer-funded support already covers lower- and middle-income workers.',
    ],
    agreeMeans: 'favouring a pooled safety net for retrenched workers',
    disagreeMeans: 'favouring targeted, job-search-linked support',
    stances: {
      pap: {
        v: -1,
        note: 'Introduced the taxpayer-funded SkillsFuture Jobseeker Support scheme in 2025 — up to $6,000 over six months, tied to job-search activities — rather than a contribution-based insurance scheme.',
        src: S.momJobseeker,
      },
      wp: {
        v: 2,
        note: 'Proposes redundancy insurance paying 40% of last salary (capped) for up to six months, funded by employer and employee premiums of 0.1% of salary.',
        src: S.wpManifesto,
      },
      sdp: {
        v: 1,
        note: 'Proposes retrenchment insurance for involuntarily unemployed workers, paid out of their CPF savings.',
        src: S.manifestoDb,
      },
      nsp: {
        v: 1,
        note: 'Proposes a Jobs Transition Security Fund for retraining, wage bridging and placements for displaced workers.',
        src: S.manifestoDb,
      },
    },
    sources: [S.momJobseeker, S.wpManifesto],
  },
  {
    id: 'retrenchment-law',
    topic: 'work',
    axis: 'economic',
    dir: 1,
    statement: 'Compensation for retrenched workers should be left to employers and unions to negotiate, rather than set by law.',
    context: 'Retrenchment benefits are guided by a tripartite advisory, not by legislation.',
    background:
      'Singapore’s employment law does not require retrenchment benefits. An advisory from the government, unions and employers says workers with at least two years’ service should generally receive a payment — the norm being two weeks to one month’s salary per year of service, depending on the company’s finances. The WP, PSP and others want a legal minimum, so that benefits do not depend on a worker’s bargaining power.',
    forArgs: [
      'Firms in difficulty can pay what they can afford instead of facing rigid rules.',
      'Singapore’s tripartite model settles disputes through consensus rather than litigation.',
      'Mandatory payouts could deter hiring or push struggling firms to close.',
    ],
    againstArgs: [
      'Workers in non-unionised firms have little bargaining power.',
      'A legal floor gives every worker certainty.',
      'Many developed economies legislate a minimum severance payment.',
    ],
    agreeMeans: 'favouring flexible, negotiated arrangements',
    disagreeMeans: 'favouring legally guaranteed worker protections',
    stances: {
      pap: {
        v: 1,
        note: 'Relies on the non-binding tripartite advisory, under which benefits typically range from two weeks to one month’s pay per year of service.',
        src: S.momRetrenchment,
      },
      wp: { v: -2, note: 'Calls for retrenchment benefits to be mandated by law.', src: S.wpManifesto },
      psp: {
        v: -2,
        note: 'Proposes statutory retrenchment benefits of at least two weeks’ salary per year of service for workers with two or more years’ service.',
        src: S.pspManifesto,
      },
      sdp: { v: -1, note: 'Proposes fair employment laws to protect the interests of workers.', src: S.manifestoDb },
      spp: {
        v: -2,
        note: 'Proposes writing fair-hiring guidelines into law, including mandatory retrenchment benefits.',
        src: S.manifestoDb,
      },
      nsp: { v: -1, note: 'Proposes legal protection for fair retrenchment, including for gig workers.', src: S.manifestoDb },
    },
    sources: [S.momRetrenchment],
  },

  // ─────────────────────────────────────── Housing ───────────────────────────────────────
  {
    id: 'land-cost',
    topic: 'housing',
    axis: 'economic',
    dir: -1,
    statement: 'New HDB flats should be sold without charging for the land, as long as owners don’t later sell them on the open market.',
    context: 'HDB pays the state the market value of the land for new flats, and that money goes into the reserves.',
    background:
      'BTO flats are priced below market value, with grants on top, but HDB still pays fair market value for state land, and those payments are added to the past reserves; HDB’s resulting deficit is covered by the Budget. PSP’s “Affordable Homes Scheme” and SDP’s “Non-Open Market” flats would instead price new flats at roughly construction cost — under PSP’s plan the land cost is repaid only if the owner later sells on the open market, while SDP’s flats could only be sold back to HDB. The government argues that giving away land would deplete the reserves.',
    forArgs: [
      'Flats could become far cheaper for families who just want a home.',
      'Smaller mortgages would leave more CPF savings for retirement.',
      'Land for schools and hospitals isn’t charged; homes are essential infrastructure too.',
    ],
    againstArgs: [
      'Land is a national asset; giving it away shrinks what future generations inherit.',
      'Two classes of flats with different resale rules could create new inequities.',
      'New flats are already heavily subsidised through discounts and grants.',
    ],
    agreeMeans: 'favouring cheaper homes even at a cost to the reserves',
    disagreeMeans: 'favouring paying full land value into the reserves',
    stances: {
      pap: {
        v: -2,
        note: 'Says HDB must pay fair market value for state land into the reserves; then-National Development Minister Desmond Lee called waiving it a “raid” on the reserves. Affordability comes through subsidies and grants instead.',
        src: S.desmondLeeLand,
      },
      wp: {
        v: 0,
        note: 'Has not proposed waiving land costs. Instead wants BTO prices pegged to buyers’ incomes (a price-to-income ratio near 3), cheaper 70-year leases and transparency on how land is valued.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Its Affordable Homes Scheme would sell new flats at construction cost plus a location premium, with land cost repaid only on resale in the open market.',
        src: S.pspManifesto,
      },
      sdp: {
        v: 2,
        note: 'Its Non-Open Market scheme would price new flats at construction and administrative cost, with owners selling back to HDB rather than on the open market.',
        src: S.sdpPolicy,
      },
      nsp: {
        v: 1,
        note: 'Calls for an audit of HDB land-cost pricing and full transparency on how land is valued.',
        src: S.manifestoDb,
      },
    },
    sources: [S.mofLandCost, S.pspManifesto, S.sdpPolicy],
  },
  {
    id: 'hdb-asset',
    topic: 'housing',
    axis: 'economic',
    dir: 1,
    statement: 'HDB flats should remain assets that owners can sell at market prices, not just homes to live in.',
    context: 'Around three in four resident households live in HDB flats; for many it is their biggest asset.',
    background:
      'Singapore’s public housing doubles as a retirement nest egg: owners can sell on the resale market and keep the gains. Rising resale prices make owners wealthier but push up prices for the next generation, and because leases run for 99 years, older flats face “lease decay”. The government keeps an open resale market but has tightened rules for flats in popular locations — “Plus” and “Prime” flats carry longer minimum occupation periods and subsidy clawbacks. Some opposition proposals would decouple prices from the market altogether.',
    forArgs: [
      'Many families plan their retirement around the value of their flat.',
      'Market prices let people move and upgrade freely.',
      'Decoupling prices could erode existing owners’ savings.',
    ],
    againstArgs: [
      'Treating flats as investments makes them less affordable for the next generation.',
      'With 99-year leases, flats eventually lose their value anyway.',
      'A home should be a place to live, not a speculative asset.',
    ],
    agreeMeans: 'favouring homes as appreciating assets',
    disagreeMeans: 'favouring homes priced for affordability rather than investment',
    stances: {
      pap: {
        v: 1,
        note: 'Keeps an open resale market so owners can unlock their flat’s value, while using the Plus and Prime classifications to curb windfall gains in popular areas.',
        src: S.hdbBuying,
      },
      wp: {
        v: -1,
        note: 'Wants flats seen “as affordable homes to live in, not wealth accumulation vehicles”, with an orderly transition to pricing decoupled from asset appreciation.',
        src: S.wpManifesto,
      },
      psp: {
        v: 0,
        note: 'Its scheme would let owners sell on the open market only after repaying the waived land cost; it says existing resale prices would stay stable.',
        src: S.pspManifesto,
      },
      sdp: { v: -2, note: 'Its Non-Open Market flats could be sold only back to HDB, not on the open market.', src: S.sdpPolicy },
      rdu: { v: 1, note: 'Pledges to “ensure sustainable price appreciation of HDB flats”.', src: S.manifestoDb },
      nsp: {
        v: -1,
        note: 'Proposes resale price stabilisers to stop “profit-flipping” from BTO to private property.',
        src: S.manifestoDb,
      },
    },
    sources: [S.hdbBuying, S.wpManifesto],
  },
  {
    id: 'singles-bto',
    topic: 'housing',
    axis: 'social',
    dir: -1,
    statement: 'Singles should be able to buy new HDB flats from age 28, instead of having to wait until 35.',
    context: 'Singles can buy a 2-room Flexi BTO flat only from age 35; couples can apply from 21.',
    background:
      'Singapore’s housing rules favour married couples and families, reflecting a long-standing policy goal of encouraging marriage and parenthood. Since 2024, singles aged 35 and above can buy 2-room Flexi flats in every location, but younger singles must rent or live with family. The WP and PSP propose lowering the age to 28 (the SPP suggests 30), arguing that high rents leave young adults stuck.',
    forArgs: [
      'High private rents make independent living unaffordable for many young adults.',
      'Housing rules shouldn’t penalise people for not being married.',
      'Earlier home ownership could help people plan careers and families.',
    ],
    againstArgs: [
      'Limited BTO supply should go first to couples starting families.',
      'Lowering the age could lengthen waiting times for families.',
      'Family-centred housing policy supports marriage and the birth rate.',
    ],
    agreeMeans: 'favouring equal treatment of singles',
    disagreeMeans: 'favouring housing rules that prioritise families',
    stances: {
      pap: {
        v: -1,
        note: 'Keeps the minimum age at 35 for singles, while opening 2-room Flexi flats in all locations to them from 2024; families get priority.',
        src: S.hdbSingles,
      },
      wp: { v: 2, note: 'Proposes letting singles buy 2-room BTO flats from age 28.', src: S.wpManifesto },
      psp: {
        v: 2,
        note: 'Proposes letting singles aged 28 and above buy 2- and 3-room BTO flats and resale flats of any type.',
        src: S.pspManifesto,
      },
      spp: { v: 1, note: 'Proposes lowering the minimum age for singles to 30.', src: S.manifestoDb },
    },
    sources: [S.hdbSingles],
  },

  // ─────────────────────────── Healthcare, welfare & retirement ───────────────────────────
  {
    id: 'copayments',
    topic: 'care',
    axis: 'economic',
    dir: 1,
    statement: 'Patients should keep paying part of their own medical bills — through MediSave and co-payments — rather than healthcare being funded mostly by taxes.',
    context: 'Singapore combines subsidies with MediSave savings, MediShield Life insurance and co-payments by patients.',
    background:
      'Singapore spends less on healthcare than most rich countries, partly because patients share costs. Public hospital bills are subsidised — by up to 80% for lower-income patients in subsidised wards — MediShield Life gives everyone basic insurance, MediSave accounts pay part of the bill, and MediFund helps those who still cannot pay. The government argues co-payments discourage over-use; in 2025 it barred new private insurance riders from covering the minimum deductible. The SDP wants a single-payer system funded largely through taxes, and PSP wants the state to pay everyone’s basic insurance premiums.',
    forArgs: [
      'Sharing costs discourages unnecessary treatment and keeps premiums and taxes lower.',
      'MediSave builds personal savings for one’s own healthcare.',
      'The system has kept costs comparatively low while delivering good outcomes.',
    ],
    againstArgs: [
      'Co-payments can deter people from seeking care until problems get worse.',
      'Chronic illness can drain MediSave and family savings over time.',
      'Tax-funded systems spread risk more fairly across society.',
    ],
    agreeMeans: 'favouring personal responsibility in paying for healthcare',
    disagreeMeans: 'favouring tax-funded healthcare with low out-of-pocket costs',
    stances: {
      pap: {
        v: 2,
        note: 'Combines subsidies with MediSave, MediShield Life and co-payments to curb over-use. In 2025 it barred new insurance riders from covering the minimum deductible, citing over-consumption and rising premiums.',
        src: S.mohRiders,
      },
      wp: {
        v: 0,
        note: 'Works within the MediSave model but wants it more flexible — letting over-60s use MediSave for all medical expenses and removing limits for chronic illness.',
        src: S.wpManifesto,
      },
      psp: {
        v: -1,
        note: 'Wants the government to pay everyone’s basic MediShield Life and CareShield Life premiums, and to centralise drug purchasing to cut costs.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Proposes a single-payer system — a National Health Investment Fund financed by fixed monthly contributions, with the government covering the rest through taxes.',
        src: S.sdpPolicy,
      },
      rdu: {
        v: -1,
        note: 'Wants MediSave to be a supplementary fund rather than the main way of paying, with caps on out-of-pocket costs.',
        src: S.manifestoDb,
      },
      spp: { v: -1, note: 'Proposes capping out-of-pocket costs through a universal scheme.', src: S.manifestoDb },
      nsp: {
        v: -1,
        note: 'Proposes income-linked caps on out-of-pocket costs at public hospitals and $10 GP visits.',
        src: S.manifestoDb,
      },
    },
    sources: [S.mohRiders, S.sdpPolicy],
  },
  {
    id: 'elderly-income',
    topic: 'care',
    axis: 'economic',
    dir: -1,
    statement: 'Every Singaporean aged 65 and above with little retirement savings should get a guaranteed monthly payout of around $500 from the government.',
    context: 'Lower-income seniors receive means-tested Silver Support payouts and CPF top-ups, at lower amounts.',
    background:
      'Singapore has no universal state pension; retirement income comes mainly from each person’s own CPF savings, paid out monthly through CPF LIFE. Seniors who earned low wages over their working lives receive quarterly Silver Support payouts and government CPF top-ups, with amounts depending on flat type and household income. The SDP proposes a broader scheme paying around $500 a month to low-income seniors; the PSP proposes doubling Silver Support.',
    forArgs: [
      'Many older Singaporeans earned low wages before CPF was as generous as it is today.',
      'A predictable payout gives dignity and reduces poverty in old age.',
      'Singapore’s strong finances can afford it.',
    ],
    againstArgs: [
      'It would be costly as the population ages rapidly.',
      'It weakens the link between work, savings and retirement income.',
      'Existing schemes already target those most in need.',
    ],
    agreeMeans: 'favouring a stronger state-funded floor in old age',
    disagreeMeans: 'favouring retirement funded mainly by personal savings',
    stances: {
      pap: {
        v: -1,
        note: 'Supports lower-income seniors through means-tested Silver Support payouts and CPF top-ups, at lower amounts than a $500 guarantee.',
        src: S.silverSupport,
      },
      psp: { v: 1, note: 'Proposes doubling Silver Support payouts, to about $144–$720 a month.', src: S.pspManifesto },
      sdp: {
        v: 2,
        note: 'Proposes paying around $500 a month to low-income seniors — about 80% of them — to supplement CPF.',
        src: S.manifestoDb,
      },
    },
    sources: [S.silverSupport, S.cpfLife],
  },
  {
    id: 'self-reliance',
    topic: 'care',
    axis: 'economic',
    dir: 1,
    statement: 'Families and individuals should be the first line of support, with government help kept as a targeted last resort.',
    context: 'Singapore’s “many helping hands” approach channels help through families, community groups and means-tested schemes.',
    background:
      'Singapore deliberately avoided building a European-style welfare state. Help is targeted: ComCare gives short- and long-term assistance to low-income households, ComLink+ pairs families with coordinators who help them set goals, and many benefits are means-tested by income or home value. Supporters credit this with sustaining work ethic and low taxes; critics say it leaves gaps, can stigmatise those who ask for help, and leans heavily on families — often women — for care.',
    forArgs: [
      'Targeting help at those in need keeps taxes low and support sustainable.',
      'It encourages work and self-reliance.',
      'Families and communities often know best what help is needed.',
    ],
    againstArgs: [
      'Means tests and paperwork can deter people who need help.',
      'Not everyone has family to fall back on.',
      'Universal support is simpler and builds solidarity.',
    ],
    agreeMeans: 'favouring self-reliance and targeted aid',
    disagreeMeans: 'favouring broader, more generous state support',
    stances: {
      pap: {
        v: 2,
        note: 'Its “many helping hands” approach puts individual and family responsibility first, with targeted, often means-tested help such as ComCare and ComLink+.',
        src: S.msfComcare,
      },
      wp: {
        v: -1,
        note: 'Calls for an official poverty line to identify and support those in need, with all assistance thresholds pegged to it.',
        src: S.wpManifesto,
      },
      psp: {
        v: -1,
        note: 'Wants the safety net strengthened and simplified into a few national schemes so that everyone can live “with dignity”.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Calls for more social spending, universal healthcare and income support for low-income seniors.',
        src: S.sdpPolicy,
      },
      rdu: {
        v: -2,
        note: 'Proposes a “Citizens’ Dividend” — an unconditional cash transfer to all Singaporeans as a financial safety net.',
        src: S.manifestoDb,
      },
    },
    sources: [S.msfComcare],
  },
  {
    id: 'cpf-withdrawal',
    topic: 'care',
    axis: null,
    dir: 1,
    statement: 'Singaporeans should be allowed to withdraw all their CPF savings at 55 if they wish, instead of setting aside a sum for monthly retirement payouts.',
    context: 'At 55, CPF members must set aside a retirement sum that funds monthly CPF LIFE payouts from age 65.',
    background:
      'The Central Provident Fund is a compulsory savings scheme. Members can withdraw some savings from 55, but must keep a Full Retirement Sum — or a lower Basic Retirement Sum if they own a property — in their Retirement Account, which funds lifelong monthly payouts under CPF LIFE from 65. The rules are designed to stop people outliving their savings. Some parties, including the SDP, want members to have full control over their own money.',
    forArgs: [
      'It’s your money — you should decide how to use it.',
      'Some people have better uses for a lump sum, such as clearing debt or starting a business.',
      'Rigid rules can feel like the state doesn’t trust citizens.',
    ],
    againstArgs: [
      'People who withdraw everything risk running out of money in old age.',
      'Lifelong payouts protect against living longer than expected.',
      'The state may end up supporting those who spend their savings early.',
    ],
    agreeMeans: 'favouring individual control over retirement savings',
    disagreeMeans: 'favouring mandatory saving for lifelong payouts',
    stances: {
      pap: {
        v: -2,
        note: 'Requires members to set aside a retirement sum at 55 to fund lifelong CPF LIFE payouts, to guard against outliving savings.',
        src: S.cpfLife,
      },
      sdp: { v: 2, note: 'Proposes abolishing the CPF Minimum Sum Scheme.', src: S.manifestoDb },
      nsp: {
        v: 1,
        note: 'Proposes an opt-in plan giving seniors more freedom to draw down CPF for essential needs.',
        src: S.manifestoDb,
      },
    },
    sources: [S.cpfLife],
  },

  // ─────────────────────────────── Immigration & population ───────────────────────────────
  {
    id: 'pmet-locals',
    topic: 'immigration',
    axis: 'openness',
    dir: -1,
    statement: 'Companies should have to show they could not find a suitable Singaporean before hiring a foreigner on an Employment Pass.',
    context: 'Most Employment Pass jobs must first be advertised to locals for 14 days, and applications are scored under the COMPASS framework.',
    background:
      'Employment Passes are for foreign professionals, managers and executives. Since 2023 applications must pass COMPASS, a points system that rewards higher salaries, a diverse workforce and skills in short supply, on top of minimum salaries (from $5,600 a month in 2025). Under the Fair Consideration Framework, firms must advertise most EP jobs to locals first — but they don’t have to prove no Singaporean was suitable. PSP and others want that requirement, plus quotas or levies on EPs.',
    forArgs: [
      'It would give Singaporeans a fair first shot at good jobs.',
      'Advertising requirements alone can become a box-ticking exercise.',
      'It would reduce perceived discrimination in hiring.',
    ],
    againstArgs: [
      'Extra red tape could deter investment and slow hiring.',
      'Firms may need specific skills that are scarce locally.',
      'COMPASS already pushes firms to hire and develop local staff.',
    ],
    agreeMeans: 'favouring stronger protection for local workers',
    disagreeMeans: 'favouring employer flexibility to hire globally',
    stances: {
      pap: {
        v: -1,
        note: 'Requires most EP jobs to be advertised locally first and screens applications through COMPASS, but rejects a “prove no local” rule or EP quotas as harmful to investment.',
        src: S.momEp,
      },
      wp: {
        v: 1,
        note: 'Wants Singaporeans to form the core of the workforce, Employment Passes tied to skills transfer to locals, and better data on underemployment to guide approvals.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Proposes requiring evidence that no suitable Singaporean could be found, plus per-company EP quotas, a $1,200 monthly EP levy and a $10,000 qualifying salary.',
        src: S.pspManifesto,
      },
      sdp: {
        v: 2,
        note: 'Proposes a “Talent Track” points scheme with rigorous checks on foreign professionals, and cutting those hired mainly because they are cheaper.',
        src: S.sdpPolicy,
      },
      spp: {
        v: 2,
        note: 'Proposes higher local-hiring quotas and tax breaks for firms that prioritise Singaporean PMETs.',
        src: S.manifestoDb,
      },
      ppp: {
        v: 2,
        note: 'Wants “Singaporeans first” hiring, including requiring multinationals to fill at least 60% of jobs with Singaporeans before getting tax incentives.',
        src: S.manifestoDb,
      },
    },
    sources: [S.momEp],
  },
  {
    id: 'immigration-growth',
    topic: 'immigration',
    axis: 'openness',
    dir: 1,
    statement: 'Singapore should keep taking in new citizens and permanent residents to offset its low birth rate, even if the population keeps growing.',
    context: 'The fertility rate is below 1.0. The population reached 6.21 million in June 2026, including 3.68 million citizens.',
    background:
      'Without immigration, Singapore’s citizen population would soon start to shrink and age quickly. The government grants citizenship and permanent residency at what it calls a calibrated pace to keep the citizen population stable. As of June 2026 there were 3.68 million citizens, 0.55 million permanent residents and 1.98 million non-residents. Critics worry about crowding, strain on infrastructure, competition for jobs and homes, and integration.',
    forArgs: [
      'New citizens help offset an ageing, shrinking workforce.',
      'A growing population sustains the economy and funds services for the elderly.',
      'Many new citizens are already well integrated.',
    ],
    againstArgs: [
      'Faster growth strains housing, transport and public services.',
      'Integration takes time, and rapid inflows can weaken social cohesion.',
      'The focus should be on raising Singaporeans’ own birth rate and productivity.',
    ],
    agreeMeans: 'favouring openness to immigration for growth',
    disagreeMeans: 'favouring tighter limits on population growth',
    stances: {
      pap: {
        v: 1,
        note: 'Admits new citizens and PRs at a “calibrated” pace to keep the citizen population from shrinking, while saying it has no fixed population target.',
        src: S.population,
      },
      wp: {
        v: 0,
        note: 'Does not oppose immigration outright, but wants a Singaporean core in the workforce and the government’s population projections published.',
        src: S.wpManifesto,
      },
      sdp: {
        v: -1,
        note: 'Opposes growing the population towards 10 million and says sensible immigration limits will let Singaporean culture flourish.',
        src: S.sdpPolicy,
      },
      ppp: {
        v: -2,
        note: 'Proposes capping the population at 6.5 million and tightening the granting of new citizenships.',
        src: S.manifestoDb,
      },
    },
    sources: [S.population],
  },
  {
    id: 'ceca',
    topic: 'immigration',
    axis: 'openness',
    dir: -1,
    statement: 'Singapore should renegotiate trade agreements such as CECA with India that make it easier for foreign professionals to work here.',
    context: 'The 2005 Comprehensive Economic Cooperation Agreement with India has become a flashpoint in debates over foreign professionals.',
    background:
      'CECA covers trade in goods, services and investment between Singapore and India. Critics, led by the PSP, argue it eases the way for Indian professionals to work in Singapore. The government says CECA gives no one free access to jobs here — foreign professionals still need work passes under Singapore’s usual rules — and has warned that the debate risks taking on racist undertones.',
    forArgs: [
      'Concerns about competition for professional jobs deserve to be addressed.',
      'Trade deals should be reviewed regularly to make sure they benefit locals.',
      'Clearer terms could reduce anxiety and misinformation.',
    ],
    againstArgs: [
      'CECA does not give unrestricted access to jobs; work-pass rules still apply.',
      'Reopening trade deals could hurt Singapore’s reputation as a reliable partner.',
      'Singling out one agreement risks stoking prejudice against one community.',
    ],
    agreeMeans: 'favouring protecting local jobs over trade openness',
    disagreeMeans: 'favouring keeping Singapore’s trade agreements intact',
    stances: {
      pap: {
        v: -2,
        note: 'Defends CECA, saying it does not give Indian professionals free access to jobs; ministers rebutted the PSP’s 2021 parliamentary motion on foreign talent.',
        src: S.cecaOng,
      },
      psp: {
        v: 2,
        note: 'Has led criticism of CECA in Parliament, including a 2021 motion on the anxiety caused by foreign-talent policy.',
        src: S.cecaDebate,
      },
      spp: { v: 2, note: 'Proposes reassessing CECA to address concerns over labour inflows.', src: S.manifestoDb },
      ppp: {
        v: 2,
        note: 'Proposes reviewing and amending CECA so Singaporeans have fair access to PMET jobs.',
        src: S.manifestoDb,
      },
    },
    sources: [S.cecaOng, S.cecaDebate],
  },
  {
    id: 'foreign-talent-open',
    topic: 'immigration',
    axis: 'openness',
    dir: 1,
    statement: 'Singapore must stay open to foreign talent, even in jobs that Singaporeans also want, to remain a competitive global hub.',
    context: 'Non-residents make up over a third of Singapore’s workforce, from construction workers to senior executives.',
    background:
      'The government argues that access to global talent keeps multinationals investing here, which in turn creates good jobs for Singaporeans, and that frameworks such as COMPASS and rising salary thresholds keep foreign hiring complementary to local workers. Opposition parties broadly accept the need for foreign workers but want a stronger “Singaporean core”, with quotas, levies or higher salary thresholds for foreign professionals.',
    forArgs: [
      'Investment and high-value jobs depend on access to skills from abroad.',
      'Competition raises standards and productivity.',
      'Closing up could push companies to rival hubs.',
    ],
    againstArgs: [
      'Local professionals face intense competition, especially mid-career.',
      'Over-reliance on foreign talent can hold back the development of local workers.',
      'Rapid inflows strain social cohesion and infrastructure.',
    ],
    agreeMeans: 'favouring Singapore as an open global hub',
    disagreeMeans: 'favouring a stronger Singaporean core in the workforce',
    stances: {
      pap: {
        v: 2,
        note: 'Argues openness to global talent sustains investment and good jobs, with COMPASS and salary thresholds keeping foreign hiring complementary.',
        src: S.momEp,
      },
      wp: {
        v: -1,
        note: 'Says Singaporean workers should form the core of the economy, “even as we welcome suitably qualified foreigners”.',
        src: S.wpManifesto,
      },
      psp: {
        v: -2,
        note: 'Wants EP quotas, a $1,200 monthly levy and a $10,000 salary floor to level the playing field for Singaporeans.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Wants to cut the hiring of foreign professionals whose main advantage is accepting lower pay.',
        src: S.sdpPolicy,
      },
      spp: {
        v: -1,
        note: 'Proposes gradually reducing S Pass and Employment Pass quotas in sectors that can be automated.',
        src: S.manifestoDb,
      },
      ppp: { v: -2, note: 'Campaigns on “Singaporeans first” for job security.', src: S.manifestoDb },
    },
    sources: [S.momEp],
  },

  // ─────────────────────────────── Democracy & elections ───────────────────────────────
  {
    id: 'dominant-party',
    topic: 'democracy',
    axis: 'social',
    dir: 1,
    statement: 'Singapore is better governed by one dominant party with a strong mandate than by a Parliament where the opposition holds many more seats.',
    context: 'The PAP has governed since 1959. It won 87 of 97 seats in 2025 with 65.6% of the vote.',
    background:
      'The PAP argues that a strong, stable government with an experienced team has let Singapore plan for the long term and act decisively in crises. Opposition parties argue that more opposition MPs would improve scrutiny, guard against complacency and stop the ruling party amending the Constitution on its own — which needs only a two-thirds majority, a threshold the PAP has always held.',
    forArgs: [
      'Stable, long-term planning has served Singapore well.',
      'A fragmented Parliament could bring gridlock and short-termism.',
      'In a crisis, decisive government matters.',
    ],
    againstArgs: [
      'Without strong checks, mistakes and complacency go unchallenged.',
      'A two-thirds majority lets one party change the Constitution alone.',
      'Healthy democracies need credible alternatives ready to govern.',
    ],
    agreeMeans: 'favouring stability and a strong executive',
    disagreeMeans: 'favouring stronger checks and political competition',
    stances: {
      pap: {
        v: 2,
        note: 'Campaigned in 2025 on the need for a strong mandate and an experienced team to steer Singapore through global turbulence.',
        src: S.papLaunch,
      },
      wp: {
        v: -2,
        note: 'Argues that a “loyal opposition” is part of Singapore’s system “by design”, and that more opposition MPs mean better checks.',
        src: S.wpManifesto,
      },
      psp: {
        v: -2,
        note: 'Says more than a third of seats must go to the opposition so the PAP cannot amend the Constitution at will.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Has long campaigned for a more competitive political system, including a 2025 petition for electoral reform.',
        src: S.sdpPetition,
      },
    },
    sources: [S.papLaunch, S.wpManifesto, S.pspManifesto],
  },
  {
    id: 'grc',
    topic: 'democracy',
    axis: 'social',
    dir: -1,
    statement: 'Group Representation Constituencies (GRCs) should be abolished so that every MP is elected in a single-member ward.',
    context: 'In 2025, 82 of 97 MPs were elected in team-based GRCs, each of which must include at least one minority-race candidate.',
    background:
      'GRCs were introduced in 1988 to guarantee minority-race representation in Parliament: voters choose a team of four or five candidates, at least one of whom must be Malay, Indian or from another minority community. Critics argue that GRCs make it much harder for small parties to win seats, let new candidates ride on ministers’ coattails, and leave vacancies unfilled without by-elections. The government says GRCs remain the most reliable way to ensure a multiracial Parliament.',
    forArgs: [
      'Every MP would be directly accountable to their own voters.',
      'Elections would become more competitive for smaller parties.',
      'Minority representation could be secured in other ways, such as a minority NCMP scheme or proportional representation.',
    ],
    againstArgs: [
      'GRCs guarantee minority MPs whom voters might not otherwise elect.',
      'They push every party to field multiracial teams.',
      'Larger constituencies let town councils run estates efficiently.',
    ],
    agreeMeans: 'favouring more competitive elections and individual accountability',
    disagreeMeans: 'favouring guaranteed minority representation through GRCs',
    stances: {
      pap: {
        v: -2,
        note: 'Maintains GRCs as the way to guarantee minority-race MPs; the 2025 election used 18 GRCs and 15 single-member wards.',
        src: S.ebrc2025,
      },
      wp: {
        v: 2,
        note: 'Proposes reverting all GRCs to single-member wards, with parties fielding multiracial slates, and scrapping the NCMP and NMP schemes.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Calls for GRCs to be abolished, with minority representation secured through a minority NCMP scheme or a mixed proportional system.',
        src: S.pspManifesto,
      },
      sdp: { v: 2, note: 'Its 2025 electoral-reform petition calls for the GRC system to be scrapped.', src: S.sdpPetition },
      nsp: { v: 2, note: 'Proposes abolishing GRCs and introducing proportional representation.', src: S.manifestoDb },
    },
    sources: [S.ebrc2025, S.wpManifesto, S.pspManifesto],
  },
  {
    id: 'ebrc',
    topic: 'democracy',
    axis: 'social',
    dir: -1,
    statement: 'The committee that draws electoral boundaries, and the Elections Department, should be independent of the Prime Minister’s Office.',
    context: 'The Electoral Boundaries Review Committee is appointed by the Prime Minister and made up of senior civil servants.',
    background:
      'Before each election the committee redraws constituency boundaries, often merging, splitting or creating wards. Its report is typically released only weeks before polling and does not explain individual changes in detail. The government says the committee’s civil servants act professionally and impartially; opposition parties say placing it under the Prime Minister’s Office creates at least the appearance of gerrymandering, and want an independent commission.',
    forArgs: [
      'Independence would increase public trust in the fairness of elections.',
      'Many democracies use independent bodies to draw boundaries.',
      'Changes should be explained and announced well before an election.',
    ],
    againstArgs: [
      'The committee’s civil servants act professionally regardless of who appoints them.',
      'Boundaries need to track population shifts from new housing estates.',
      'A new structure would not necessarily change outcomes.',
    ],
    agreeMeans: 'favouring independent checks on how elections are run',
    disagreeMeans: 'trusting the current civil-service-led process',
    stances: {
      pap: {
        v: -2,
        note: 'Keeps the committee under the Prime Minister’s Office, saying its senior civil-servant members act impartially.',
        src: S.ebrc2025,
      },
      wp: {
        v: 2,
        note: 'Wants the Elections Department and boundaries committee removed from the PMO and overseen by a multi-partisan parliamentary committee.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Proposes a committee set up in law and chaired by a High Court judge, which must publish voter numbers and explain every boundary change.',
        src: S.pspManifesto,
      },
      sdp: {
        v: 2,
        note: 'Wants the Elections Department moved out of the PMO under an independent Elections Commission.',
        src: S.sdpPetition,
      },
      spp: {
        v: 2,
        note: 'Proposes removing the committee from the PMO and setting up an independent elections commission.',
        src: S.manifestoDb,
      },
    },
    sources: [S.ebrc2025, S.sdpPetition],
  },
  {
    id: 'foi',
    topic: 'democracy',
    axis: 'social',
    dir: -1,
    statement: 'Singapore should pass a Freedom of Information Act giving citizens a legal right to request information from government agencies.',
    context: 'Singapore has no Freedom of Information law; more than 100 countries have one.',
    background:
      'Freedom of Information laws let citizens request government documents, with exemptions for security, privacy and commercial secrets, and usually an appeal to an independent body or the courts. Singapore publishes a great deal of official data, but what is released is at the government’s discretion. The WP, PSP, RDU, NSP and SPP all propose an FOI law or a legal right to public data.',
    forArgs: [
      'Citizens and journalists could scrutinise decisions and spending.',
      'Transparency builds trust and makes misinformation harder to spread.',
      'Exemptions can protect genuine secrets.',
    ],
    againstArgs: [
      'Handling requests costs time and money.',
      'Officials may become less candid in internal advice.',
      'Much information is already published proactively.',
    ],
    agreeMeans: 'favouring a legal right to government information',
    disagreeMeans: 'favouring disclosure at the government’s discretion',
    stances: {
      pap: { v: -1, note: 'Has not adopted a Freedom of Information law despite repeated opposition proposals; disclosure remains discretionary.' },
      wp: {
        v: 2,
        note: 'Proposes a Freedom of Information Act so citizens can request information from public agencies.',
        src: S.wpManifesto,
      },
      psp: {
        v: 2,
        note: 'Proposes a Freedom of Information Act, with refusals justified in court, and automatic declassification of documents after 25 years.',
        src: S.pspManifesto,
      },
      rdu: { v: 2, note: 'Proposes passing a Freedom of Information Act.', src: S.manifestoDb },
      spp: { v: 2, note: 'Proposes a law giving the public access to government data.', src: S.manifestoDb },
      nsp: { v: 2, note: 'Proposes a Freedom of Information Act.', src: S.manifestoDb },
    },
    sources: [S.wpManifesto, S.pspManifesto],
  },
  {
    id: 'voting-age',
    topic: 'democracy',
    axis: 'social',
    dir: -1,
    statement: 'The voting age should be lowered from 21 to 18.',
    context: 'Singaporeans can vote from 21, though men are enlisted for National Service at 18.',
    background:
      'Most democracies let citizens vote from 18. In Singapore the voting age remains 21. The PSP and SPP propose lowering it, arguing that young people who serve National Service, work and pay taxes should have a say. Others argue that many legal milestones in Singapore — such as marrying without parental consent — are set at 21, and that young people have other channels to be heard.',
    forArgs: [
      '18-year-olds serve National Service and can work and pay taxes.',
      'Most democracies set the voting age at 18.',
      'Engaging young voters early builds lifelong participation.',
    ],
    againstArgs: [
      'Many 18-year-olds are still in school or National Service.',
      'Many legal milestones in Singapore are set at 21.',
      'Young people already have other ways to make their voices heard.',
    ],
    agreeMeans: 'favouring wider democratic participation',
    disagreeMeans: 'favouring the current voting age',
    stances: {
      pap: { v: -1, note: 'Has kept the voting age at 21.' },
      psp: { v: 2, note: 'Proposes lowering the voting age to 18.', src: S.pspManifesto },
      spp: { v: 2, note: 'Proposes lowering the voting age to 18 to involve young people in governance.', src: S.manifestoDb },
    },
    sources: [S.pspManifesto],
  },
  {
    id: 'ministerial-pay',
    topic: 'democracy',
    axis: null,
    dir: 1,
    statement: 'Ministers’ salaries should stay pegged to the pay of Singapore’s top earners, to attract capable people and deter corruption.',
    context: 'In 2026 the benchmark for an entry-level minister was raised from $1.1 million to $1.8 million a year.',
    background:
      'Singapore’s ministers are among the best-paid politicians in the world. Their pay is benchmarked to the median income of the top 1,000 citizen earners, minus a 40% discount to reflect public service. A 2026 review raised that benchmark from $1.1 million to $1.8 million; the government chose an initial rise of up to 9% from October 2026, and PM Wong pledged to donate his own increase for five years. Critics argue political office should be about service, and that pay should be tied to ordinary Singaporeans’ wages.',
    forArgs: [
      'High pay lets capable people serve without a big financial sacrifice.',
      'It reduces the temptation of corruption.',
      'Transparent salaries are better than hidden perks.',
    ],
    againstArgs: [
      'Leaders’ pay should reflect the incomes of the people they serve.',
      'Very high salaries can attract people for the wrong reasons.',
      'Other countries with clean governments pay their ministers far less.',
    ],
    agreeMeans: 'favouring market-benchmarked pay for ministers',
    disagreeMeans: 'favouring pay tied to public service or ordinary wages',
    stances: {
      pap: {
        v: 2,
        note: 'Accepted the 2026 review that kept the top-earner benchmark and raised it to $1.8 million for an entry-level minister, phasing in a first increase of up to 9%.',
        src: S.salary2026,
      },
      wp: {
        v: -1,
        note: 'Backed the 2026 rise in MP allowances and the 9% cap, but still prefers pegging ministers’ pay to a multiple of MPs’ pay, linked to senior public servants’ salaries.',
        src: S.wpSalary2026,
      },
      psp: {
        v: -2,
        note: 'Proposes benchmarking ministerial pay to the median income of Singapore citizens instead.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Proposes capping ministers’ pay at three times an MP’s allowance (about four times for the PM) and scrapping large bonuses.',
        src: S.sdpPolicy,
      },
    },
    sources: [S.salary2026, S.wpSalary2026],
  },

  // ──────────────────────────────── Rights & freedoms ────────────────────────────────
  {
    id: 'pofma',
    topic: 'rights',
    axis: 'social',
    dir: 1,
    statement: 'Ministers should be able to order corrections to online posts they consider false, without first going to court.',
    context: 'Under POFMA (2019), any minister can direct that a post carry a correction notice or be taken down.',
    background:
      'The Protection from Online Falsehoods and Manipulation Act lets ministers issue correction or take-down directions against statements of fact they deem false, where it is in the public interest. Recipients can ask the minister to cancel the direction and then appeal to the High Court. The government says it needs to act before falsehoods spread. Critics, including all the main opposition parties, say ministers should not be the first judges of truth — especially about their own policies — and that the law chills free speech.',
    forArgs: [
      'Falsehoods spread faster than courts can act.',
      'Correction notices leave the original post up, so readers can judge for themselves.',
      'Decisions can still be appealed in court.',
    ],
    againstArgs: [
      'Ministers become the judges of claims about their own policies.',
      'Opposition parties and critics have been frequent targets.',
      'The threat of a direction can chill legitimate debate.',
    ],
    agreeMeans: 'favouring swift government action against falsehoods',
    disagreeMeans: 'favouring court oversight to protect free speech',
    stances: {
      pap: {
        v: 2,
        note: 'Introduced POFMA in 2019; ministers have since issued directions to individuals, media outlets and opposition parties.',
        src: S.pofmaWiki,
      },
      wp: {
        v: -2,
        note: 'Voted against POFMA. Wants ministers’ decisions under POFMA and FICA subject to full judicial oversight, with appeals going to the courts rather than ministers.',
        src: S.wpManifesto,
      },
      psp: {
        v: -2,
        note: 'Wants the power to declare statements false moved from ministers to the courts, and used only against deliberate falsehood campaigns.',
        src: S.pspManifesto,
      },
      sdp: {
        v: -2,
        note: 'Mounted the first court challenge to a POFMA order in 2020, after the Manpower Ministry ordered corrections to its claims about jobs.',
        src: S.sdpPofmaCourt,
      },
      rdu: { v: -2, note: 'Proposes revising POFMA, FICA and the Protection from Harassment Act.', src: S.manifestoDb },
    },
    sources: [S.pofmaWiki, S.sdpPofmaCourt],
  },
  {
    id: 'fica',
    topic: 'rights',
    axis: 'social',
    dir: 1,
    statement: 'The government needs strong powers to counter foreign interference in local politics, even if the law gives ministers wide discretion.',
    context: 'The Foreign Interference (Countermeasures) Act, passed in 2021, lets the Home Affairs Minister act against hostile online campaigns and designate “politically significant persons”.',
    background:
      'FICA allows the minister to order platforms to block or remove content linked to hostile foreign information campaigns, and to designate individuals or groups as “politically significant”, requiring them to disclose foreign funding and links. Many decisions are reviewed by the minister or a special tribunal rather than the ordinary courts. It passed after a 10-hour debate, with Workers’ Party and PSP MPs voting against.',
    forArgs: [
      'Foreign actors do try to sway small, open societies.',
      'Covert campaigns move fast; the government needs tools to respond.',
      'Disclosure rules make foreign links visible to the public.',
    ],
    againstArgs: [
      'Broad powers with limited court review risk being used against critics.',
      'Terms like “foreign interference” and “politically significant” are defined widely.',
      'Legitimate international collaboration by civil society could be chilled.',
    ],
    agreeMeans: 'favouring strong state powers for national security',
    disagreeMeans: 'favouring tighter limits and judicial review of those powers',
    stances: {
      pap: { v: 2, note: 'Passed FICA in 2021 and has since used it to designate politically significant persons.', src: S.mhaFica },
      wp: {
        v: -2,
        note: 'Voted against FICA, arguing ministers’ decisions should be reviewable by the courts.',
        src: S.heTingRuFica,
      },
      psp: { v: -2, note: 'Voted with the WP against FICA in 2021; the bill passed 75 to 11.', src: S.ficaWiki },
      rdu: { v: -2, note: 'Proposes revising FICA, POFMA and the Protection from Harassment Act.', src: S.manifestoDb },
    },
    sources: [S.mhaFica, S.ficaWiki],
  },
  {
    id: 'isa',
    topic: 'rights',
    axis: 'social',
    dir: 1,
    statement: 'The government should keep its power to detain people without trial under the Internal Security Act.',
    context: 'The ISA allows detention without trial for up to two years at a time, renewable.',
    background:
      'The Internal Security Act dates from the colonial era. It was used against suspected communists and, controversially, in 1987’s Operation Spectrum against Catholic social workers and others accused of a Marxist conspiracy. Today it is used mainly against people involved in terrorism, including self-radicalised teenagers, some of whom are placed under restriction orders instead of detention. The government says it allows early intervention against threats that ordinary courts cannot handle; critics say detention without trial is open to abuse.',
    forArgs: [
      'It lets the authorities act before an attack, when evidence may not yet meet court standards.',
      'It protects intelligence sources that would be exposed in open court.',
      'In recent years it has been used mainly against terrorism.',
    ],
    againstArgs: [
      'Detention without trial removes basic legal safeguards.',
      'It has been used against political opponents and activists in the past.',
      'Counter-terrorism laws in other democracies work through the courts.',
    ],
    agreeMeans: 'favouring preventive powers for security',
    disagreeMeans: 'favouring due process and the right to a trial',
    stances: {
      pap: {
        v: 2,
        note: 'Retains the ISA and uses it mainly against terrorism suspects, including self-radicalised youths.',
        src: S.isaWiki,
      },
      wp: {
        v: -2,
        note: 'Its 2025 manifesto calls for the ISA to be repealed, warning it could be misused against political opponents.',
        src: S.wpManifesto,
      },
      sdp: {
        v: -2,
        note: 'Has long called for the ISA to be abolished; Chee Soon Juan said in 2011 that the times demanded it.',
        src: S.cheeIsa,
      },
      ppp: { v: -1, note: 'Wants the ISA amended to include robust checks and balances.', src: S.manifestoDb },
    },
    sources: [S.isaWiki, S.wpIsa],
  },
  {
    id: 'protests',
    topic: 'rights',
    axis: 'social',
    dir: -1,
    statement: 'Peaceful protests should be allowed anywhere, not just at Speakers’ Corner, without needing a police permit.',
    context: 'Outside Speakers’ Corner in Hong Lim Park, even a one-person protest on a public cause can require a police permit.',
    background:
      'The Public Order Act requires a permit for any public assembly or procession about a cause, except at Speakers’ Corner, where citizens can protest without one (with limits on topics such as race and religion). Permits for political protests elsewhere are rarely granted. The government argues that Singapore’s dense, diverse society makes street protests risky; activists — including SDP leaders who have been fined and jailed over unpermitted gatherings — argue it suppresses legitimate dissent.',
    forArgs: [
      'Peaceful protest is a basic democratic right.',
      'Confining protest to one park sidelines dissent.',
      'Other cities allow orderly protests with a simple notification.',
    ],
    againstArgs: [
      'Protests in a dense city can disrupt others and escalate.',
      'Racial and religious issues can quickly inflame tensions.',
      'Speakers’ Corner already provides a permit-free space.',
    ],
    agreeMeans: 'favouring freedom of assembly',
    disagreeMeans: 'favouring public order and permit controls',
    stances: {
      pap: {
        v: -2,
        note: 'Keeps the permit requirement for public assemblies outside Speakers’ Corner, citing public order and social harmony.',
        src: S.speakersCorner,
      },
      sdp: {
        v: 2,
        note: 'Has campaigned for freedom of assembly for decades; Chee Soon Juan has been fined and jailed for speaking and protesting without permits.',
        src: S.cheeWiki,
      },
    },
    sources: [S.speakersCorner],
  },
  {
    id: 'harmony-laws',
    topic: 'rights',
    axis: 'social',
    dir: 1,
    statement: 'Laws that restrict speech to protect racial and religious harmony are necessary in Singapore, even if they limit free expression.',
    context: 'The Maintenance of Racial Harmony Act, passed unanimously in 2025, lets the government order people to stop racially divisive speech.',
    background:
      'Singapore has long restricted speech that could inflame racial or religious tensions, through the colonial-era Sedition Act (since repealed) and the Maintenance of Religious Harmony Act. The 2025 Racial Harmony Act brings these powers together for race, including restraining orders and rules on foreign influence over race-based groups. Every MP voted for it, though WP and PSP MPs raised concerns that the powers were broad.',
    forArgs: [
      'Singapore’s history includes deadly racial riots; harmony can’t be taken for granted.',
      'Online speech can inflame tensions very quickly.',
      'Restraining orders allow early intervention without prosecution.',
    ],
    againstArgs: [
      'Broad powers could silence uncomfortable but legitimate discussion of race.',
      'Minorities may find it harder to raise grievances.',
      'Open discussion builds understanding better than restrictions.',
    ],
    agreeMeans: 'favouring harmony and order over unrestricted speech',
    disagreeMeans: 'favouring freer expression on race and religion',
    stances: {
      pap: {
        v: 2,
        note: 'Passed the Maintenance of Racial Harmony Act in 2025, including powers to issue restraining orders against racially divisive speech.',
        src: S.mhaRacialHarmony,
      },
      wp: {
        v: 1,
        note: 'Voted for the Racial Harmony Act while raising concerns, though it opposed the accompanying constitutional amendment.',
        src: S.wpRacialHarmony,
      },
      psp: {
        v: 1,
        note: 'Supported the Act, which passed unanimously, while Hazel Poa asked for a fair balance with free expression.',
        src: S.racialHarmonyPassed,
      },
    },
    sources: [S.mhaRacialHarmony, S.racialHarmonyPassed],
  },

  // ──────────────────────────────── Society & values ────────────────────────────────
  {
    id: 'death-penalty',
    topic: 'society',
    axis: 'social',
    dir: 1,
    statement: 'Singapore should keep the death penalty for serious drug trafficking.',
    context: 'Trafficking above set amounts — such as 15g of heroin or 500g of cannabis — can carry the death penalty.',
    background:
      'Singapore has one of the world’s strictest drug regimes. Since 2012 judges can impose life imprisonment instead of death on couriers who substantively help the authorities or who have certain mental impairments; otherwise the death sentence is mandatory. The government says the penalty deters traffickers and has broad public support. Critics, including human-rights groups, argue that it falls hardest on low-level couriers, that the evidence for deterrence is weak, and that a wrongful execution can never be undone.',
    forArgs: [
      'It deters major traffickers and helps keep drug abuse low.',
      'Surveys show most Singaporeans support it.',
      'It reflects the harm drugs do to families and communities.',
    ],
    againstArgs: [
      'It mostly punishes low-level couriers, not drug lords.',
      'There is little evidence it deters better than long prison terms.',
      'A wrongful conviction can never be corrected.',
    ],
    agreeMeans: 'favouring tough deterrence on drugs',
    disagreeMeans: 'favouring abolition or more judicial discretion',
    stances: {
      pap: {
        v: 2,
        note: 'Retains the death penalty, arguing it is an effective deterrent and that removing it would lead to more drugs entering Singapore.',
        src: S.mhaDrugPolicy,
      },
      wp: {
        v: 1,
        note: 'Does not call for abolition, but wants the mandatory death penalty removed so judges have discretion, with capital trials heard by two judges who must agree.',
        src: S.wpManifesto,
      },
      sdp: {
        v: -2,
        note: 'SDP chairman Paul Tambyah has called for the death penalty to be abolished immediately.',
        src: S.tambyahDeathPenalty,
      },
    },
    sources: [S.mhaDrugPolicy],
  },
  {
    id: 'repeal-377a',
    topic: 'society',
    axis: 'social',
    dir: -1,
    statement: 'Repealing Section 377A, which criminalised sex between men, was the right decision.',
    context: 'Parliament repealed 377A in November 2022, alongside a constitutional amendment on marriage.',
    background:
      'Section 377A was a colonial-era law criminalising sex between men; it had not been actively enforced for years. Announcing its repeal in 2022, then-PM Lee Hsien Loong said most Singaporeans would accept it, while promising to shield the definition of marriage as between a man and a woman from court challenges. The PAP voted for repeal; the Workers’ Party lifted its whip, and two of its MPs, along with a Nominated MP, voted against. The repeal passed 93 votes to 3.',
    forArgs: [
      'Consenting adults should not be criminals because of who they love.',
      'The law stigmatised gay Singaporeans even if rarely enforced.',
      'Repeal brought Singapore in line with most developed countries.',
    ],
    againstArgs: [
      'Some see it as a first step towards changing norms on marriage and family.',
      'Many religious Singaporeans felt the law reflected their values.',
      'Social change of this kind should move more slowly.',
    ],
    agreeMeans: 'favouring personal freedom for LGBTQ+ Singaporeans',
    disagreeMeans: 'favouring traditional moral norms in law',
    stances: {
      pap: {
        v: 2,
        note: 'The PAP government repealed 377A in 2022, alongside a constitutional amendment to protect the definition of marriage.',
        src: S.ndr2022,
      },
      wp: {
        v: 1,
        note: 'Lifted its party whip; most WP MPs voted for repeal, while Gerald Giam and Dennis Tan voted against.',
        src: S.wp377a,
      },
      psp: { v: 2, note: 'Both PSP NCMPs voted for repeal.', src: S.vote377a },
      sdp: { v: 2, note: 'Has supported repealing 377A since at least 2007.', src: S.sdp377a },
    },
    sources: [S.ndr2022, S.vote377a],
  },
  {
    id: 'same-sex-marriage',
    topic: 'society',
    axis: 'social',
    dir: -1,
    statement: 'Same-sex couples should be able to marry, or have their partnerships legally recognised, in Singapore.',
    context: 'A 2022 constitutional amendment means Parliament, not the courts, defines marriage — currently as between a man and a woman.',
    background:
      'Singapore does not recognise same-sex marriages or civil partnerships, including those registered abroad. Rules on public housing, adoption and media classification are built around marriage between a man and a woman. The 2022 amendment (Article 156) means any change must come through Parliament rather than the courts. The government says it has no plans to change the definition; the PSP has said the question should be settled by a referendum.',
    forArgs: [
      'Same-sex couples should have equal access to rights such as housing and inheritance.',
      'Many democracies now recognise same-sex partnerships.',
      'Legal recognition would reduce discrimination and stigma.',
    ],
    againstArgs: [
      'Many Singaporeans believe marriage should remain between a man and a woman.',
      'It could change policies on housing, adoption and education.',
      'A change of this kind needs broad social consensus first.',
    ],
    agreeMeans: 'favouring legal equality for same-sex couples',
    disagreeMeans: 'favouring the traditional definition of marriage',
    stances: {
      pap: {
        v: -2,
        note: 'Amended the Constitution in 2022 to protect Parliament’s definition of marriage between a man and a woman, and says it has no plans to change it.',
        src: S.ndr2022,
      },
      wp: {
        v: 0,
        note: 'Has no party position. Most WP MPs supported the 2022 constitutional amendment; Sylvia Lim and He Ting Ru abstained.',
        src: S.vote377a,
      },
      psp: {
        v: 0,
        note: 'Says the definition of marriage should be decided by a national referendum; its NCMPs voted against the 2022 amendment on that basis.',
        src: S.vote377a,
      },
      ppp: {
        v: -2,
        note: 'Proposes amending the Constitution to state that marriage is between a biological male and female.',
        src: S.manifestoDb,
      },
    },
    sources: [S.ndr2022, S.vote377a],
  },
  {
    id: 'eip',
    topic: 'society',
    axis: 'social',
    dir: 1,
    statement: 'HDB’s ethnic quotas should be kept to prevent racial enclaves, even if they make it harder for some owners to sell their flats.',
    context: 'Since 1989, the Ethnic Integration Policy has capped the share of each race in every HDB block and neighbourhood.',
    background:
      'The Ethnic Integration Policy sets maximum shares for Chinese, Malay, and Indian and other residents in each block and neighbourhood, so that estates stay mixed. When a block reaches its limit, owners can sell only to buyers of certain races, which can shrink the pool of buyers and lower prices — a cost that often falls on minority sellers. The government sees the policy as a cornerstone of racial harmony; the WP wants it reviewed for resale flats, and the SDP wants it abolished.',
    forArgs: [
      'It has prevented the racial segregation seen in many cities.',
      'Mixed neighbourhoods build everyday familiarity across races.',
      'Integrated estates are part of Singapore’s identity.',
    ],
    againstArgs: [
      'Minority sellers can face longer waits and lower prices.',
      'It entrenches racial categories in daily life.',
      'Integration could be encouraged without hard quotas.',
    ],
    agreeMeans: 'favouring state measures to keep estates integrated',
    disagreeMeans: 'favouring individual choice over racial quotas',
    stances: {
      pap: { v: 2, note: 'Treats the EIP, in place since 1989, as essential to keeping estates racially mixed.', src: S.eipWiki },
      wp: {
        v: -1,
        note: 'Wants the EIP reviewed for resale flats, noting that minority sellers bear the cost when quotas are reached.',
        src: S.wpManifesto,
      },
      sdp: { v: -2, note: 'Proposes abolishing the Ethnic Integration Policy.', src: S.manifestoDb },
      spp: {
        v: -1,
        note: 'Proposes a five-year pilot relaxing ethnic quotas so minority owners can sell at fair market value.',
        src: S.manifestoDb,
      },
    },
    sources: [S.eipWiki],
  },
];

export const questionById = Object.fromEntries(questions.map((q) => [q.id, q])) as Record<string, Question>;
