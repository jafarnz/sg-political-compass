import type { Source } from './types';

/** Shared, verified source links. Checked December 2026. */
export const S = {
  // Manifestos & party platforms
  wpManifesto: { label: 'Workers’ Party Manifesto 2025', url: 'https://www.wp.sg/manifesto' },
  pspManifesto: {
    label: 'Progress Singapore Party Manifesto 2025 (PDF)',
    url: 'https://psp.org.sg/wp-content/uploads/2025/04/PSP-Manifesto-2025.pdf',
  },
  sdpPolicy: { label: 'Singapore Democratic Party policies', url: 'https://yoursdp.org/policy/' },
  papManifesto: { label: 'People’s Action Party Manifesto 2025', url: 'https://www.pap.org.sg/manifesto/' },
  manifestoDb: {
    label: 'GE2025 manifesto database (We, The Citizens)',
    url: 'https://nerdykirst.notion.site/GE2025-Manifestos-by-We-The-Citizens-1d8622956d1980259069e6a2c3e2500b',
  },

  // Taxes, reserves, economy
  irasGst: { label: 'IRAS: GST rate change', url: 'https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-rate-change' },
  gst2030: {
    label: 'Mothership: No further GST rise needed until 2030, says Wong (Feb 2024)',
    url: 'https://mothership.sg/2024/02/spore-wont-need-further-gst-increases-until-2030-dpm-wong/',
  },
  wongWealthTax: {
    label: 'CNBC: Wong on why wealth taxes are hard to implement (Feb 2022)',
    url: 'https://www.cnbc.com/2022/02/21/singapore-finance-minister-lawrence-wong-on-wealth-taxes.html',
  },
  leeWealthTax: {
    label: 'Mothership: Difficult to tax wealth in S’pore, says PM Lee (Nov 2021)',
    url: 'https://mothership.sg/2021/11/wealth-tax-singapore/',
  },
  mofReserves: { label: 'Ministry of Finance: Our reserves', url: 'https://www.mof.gov.sg/policies/reserves/' },
  mofLandCost: {
    label: 'MOF: Sale of state land, reserves and the cost of land for public housing',
    url: 'https://www.mof.gov.sg/news-resources/newsroom/impact-from-sale-of-state-land-on-reserves-and-accounting-treatment-of-cost-of-state-land-for-public-housing/',
  },
  nccsCarbonTax: {
    label: 'National Climate Change Secretariat: Carbon tax',
    url: 'https://www.nccs.gov.sg/singapores-climate-action/mitigation-efforts/carbontax/',
  },

  // Jobs & wages
  momPwm: { label: 'Ministry of Manpower: Progressive Wage Model', url: 'https://www.mom.gov.sg/employment-practices/progressive-wage-model' },
  pritamMinWage: {
    label: 'Mothership: ‘Not acceptable’ for any Singaporean to earn under $1,300, says Pritam Singh (Oct 2020)',
    url: 'https://mothership.sg/2020/10/not-acceptable-singaporean-earn-less-1300-pritam-singh/',
  },
  jamusMinWage: {
    label: 'Yahoo News: Studies show minimum wage can work, says Jamus Lim (Oct 2020)',
    url: 'https://ca.news.yahoo.com/multiple-studies-minimum-wage-work-not-folksy-wisdom-jamus-140116956.html',
  },
  momJobseeker: {
    label: 'Ministry of Manpower: SkillsFuture Jobseeker Support scheme',
    url: 'https://www.mom.gov.sg/newsroom/press-releases/2024/0827-skillsfuture-jobseeker-support',
  },
  momRetrenchment: { label: 'Ministry of Manpower: Retrenchment', url: 'https://www.mom.gov.sg/employment-practices/retrenchment' },
  tanSeeLengJobs: {
    label: 'Yahoo News: Tan See Leng criticises PSP’s job proposals (Sep 2021)',
    url: 'https://au.news.yahoo.com/tan-see-leng-slams-psp-leong-mun-wai-job-proposals-154458820.html',
  },

  // Housing
  desmondLeeLand: {
    label: 'Mothership: Desmond Lee on how land for BTO flats is valued (Jan 2023)',
    url: 'https://mothership.sg/2023/01/desmond-lee-hdb-land-value/',
  },
  indraneeHousing: {
    label: 'MND: Speech by Indranee Rajah on the public housing motion',
    url: 'https://www.mnd.gov.sg/newsroom/parliament-matters/speeches/view/speech-by-2m-indranee-at-affordable-and-accessible-public-housing-motion-at-parliament',
  },
  hdbSingles: { label: 'HDB: Eligibility for singles', url: 'https://www.hdb.gov.sg/buying-a-flat/flat-grant-and-loan-eligibility/singles' },
  hdbBuying: { label: 'HDB: Buying a flat', url: 'https://www.hdb.gov.sg/buying-a-flat' },

  // Healthcare, welfare, retirement
  mohRiders: {
    label: 'Ministry of Health: New requirements for Integrated Shield Plan riders (Nov 2025)',
    url: 'https://www.moh.gov.sg/newsroom/new-requirements-for-integrated-shield-plan-riders-to-strengthen-sustainability-of-private-health-insurance-and-address-rising-healthcare-costs/',
  },
  cpfLife: { label: 'CPF Board: CPF LIFE', url: 'https://www.cpf.gov.sg/member/retirement-income/monthly-payouts/cpf-life' },
  silverSupport: {
    label: 'CPF Board: Silver Support Scheme',
    url: 'https://www.cpf.gov.sg/member/retirement-income/government-support/silver-support-scheme',
  },
  msfComcare: { label: 'Ministry of Social and Family Development: ComCare', url: 'https://www.msf.gov.sg/what-we-do/comcare' },

  // Immigration
  momEp: { label: 'Ministry of Manpower: Employment Pass eligibility and COMPASS', url: 'https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility' },
  population: {
    label: 'Population in Brief 2026: overall population',
    url: 'https://www.population.gov.sg/our-population/population-trends/overall-population/',
  },
  cecaOng: {
    label: 'Mothership: Ong Ye Kung and Leong Mun Wai debate CECA (Jul 2021)',
    url: 'https://mothership.sg/2021/07/after-ong-ye-kung-exchanges-leong-mun-wai-accepts-free-movement-was-not-used-as-bargaining-chip-in-ceca/',
  },
  cecaDebate: {
    label: 'Mothership: Lawrence Wong and Leong Mun Wai clash in jobs debate (Sep 2021)',
    url: 'https://mothership.sg/2021/09/lawrence-wong-leong-mun-wai-ceca-debate/',
  },
  lmwEp: {
    label: 'Mothership: Leong Mun Wai proposes $10,000 EP qualifying salary (Sep 2021)',
    url: 'https://mothership.sg/2021/09/leong-mun-wai-ep-10000/',
  },

  // Democracy
  papLaunch: {
    label: 'Mothership: Wong at PAP manifesto launch — voters must decide who leads at a ‘critical juncture’ (Apr 2025)',
    url: 'https://mothership.sg/2025/04/sporeans-must-decide-on-team-to-lead-nation-at-this-critical-juncture-lawrence-wong-at-pap-manifesto-launch/',
  },
  ebrc2025: {
    label: 'Elections Department: White Paper on the EBRC Report 2025 (PDF)',
    url: 'https://www.eld.gov.sg/pdf/White_Paper_on_the_Report_of_the_Electoral_Boundaries_Review_Committee_2025.pdf',
  },
  sdpPetition: {
    label: 'MustShareNews: Chee Soon Juan petitions for electoral reform (May 2025)',
    url: 'https://mustsharenews.com/dr-chee-soon-juan-petition/',
  },
  salary2026: {
    label: 'Mothership: Government accepts ministerial salary review (Sep 2026)',
    url: 'https://mothership.sg/2026/09/ministerial-salaries-increase-2026/',
  },
  wpSalary2026: {
    label: 'Workers’ Party: Pritam Singh on the 2026 salary review',
    url: 'https://www.wp.sg/parliament/speech-by-pritam-singh-on-debate-on-ministerial-statement-salary-review',
  },
  pmoLo: {
    label: 'Prime Minister’s Office: Statement on the Leader of the Opposition (Jan 2026)',
    url: 'https://www.pmo.gov.sg/newsroom/statement-by-pm-wong-on-the-leader-of-the-opposition/',
  },

  // Rights & freedoms
  pofmaWiki: {
    label: 'Wikipedia: Protection from Online Falsehoods and Manipulation Act 2019',
    url: 'https://en.wikipedia.org/wiki/Protection_from_Online_Falsehoods_and_Manipulation_Act_2019',
  },
  sdpPofmaCourt: {
    label: 'Al Jazeera: Singapore faces first legal challenge over ‘fake news’ law (Jan 2020)',
    url: 'https://www.aljazeera.com/news/2020/1/9/singapore-faces-first-legal-challenge-over-fake-news-law',
  },
  momPofmaSdp: {
    label: 'MOM: Statement on the High Court’s dismissal of SDP’s POFMA appeal (Feb 2020)',
    url: 'https://www.mom.gov.sg/newsroom/press-releases/2020/0205-mom-statement-on-the-high-courts-dismissal-of-the-sdps-appeal-against-pofma-cds',
  },
  tambyahPofma: {
    label: 'Yahoo News: MOM’s use of POFMA ‘not appropriate’, says Paul Tambyah (2019)',
    url: 'https://sg.news.yahoo.com/mo-ms-use-of-pofma-against-sdp-is-not-appropriate-party-chair-paul-tambyah-111257361.html',
  },
  mhaFica: { label: 'Ministry of Home Affairs: Foreign Interference (Countermeasures) Act', url: 'https://www.mha.gov.sg/what-we-do/foreign-interference/fica/' },
  ficaWiki: {
    label: 'Wikipedia: Foreign Interference (Countermeasures) Act 2021',
    url: 'https://en.wikipedia.org/wiki/Foreign_Interference_(Countermeasures)_Act_2021',
  },
  heTingRuFica: {
    label: 'Workers’ Party: He Ting Ru’s speech on FICA (Oct 2021)',
    url: 'https://www.wp.sg/parliament/foreign-interference-countermeasures-act-fica---speech-by-he-ting-ru',
  },
  isaWiki: { label: 'Wikipedia: Internal Security Act (Singapore)', url: 'https://en.wikipedia.org/wiki/Internal_Security_Act_(Singapore)' },
  wpIsa: {
    label: 'Workers’ Party: Position on the Internal Security Act',
    url: 'https://www.wp.sg/news/workers-party-position-on-the-internal-security-act',
  },
  cheeIsa: {
    label: 'Taipei Times: Singapore under pressure to abolish security law (Sep 2011)',
    url: 'https://www.taipeitimes.com/News/world/archives/2011/09/25/2003514158',
  },
  speakersCorner: { label: 'Wikipedia: Speakers’ Corner, Singapore', url: "https://en.wikipedia.org/wiki/Speakers%27_Corner,_Singapore" },
  cheeWiki: { label: 'Wikipedia: Chee Soon Juan', url: 'https://en.wikipedia.org/wiki/Chee_Soon_Juan' },
  mhaRacialHarmony: {
    label: 'MHA: Second reading of the Maintenance of Racial Harmony Bill (Feb 2025)',
    url: 'https://www.mha.gov.sg/media-room/newsroom/second-reading-of-the-maintenance-of-racial-harmony-bill-and-the-constitution-amendment-bill/',
  },
  wpRacialHarmony: {
    label: 'Workers’ Party: Statement on the Racial Harmony Bill (Feb 2025)',
    url: 'https://www.wp.sg/parliament/maintenance-of-racial-harmony-bill-and-constitution-amendment-bill',
  },
  racialHarmonyPassed: {
    label: 'The Straits Times via Singapore Law Watch: New law to protect racial harmony passed',
    url: 'https://www.singaporelawwatch.sg/Results/new-law-to-protect-racial-harmony-passed',
  },

  // Society & values
  mhaDrugPolicy: {
    label: 'MHA: Ministerial statement on national drug control policy (May 2024)',
    url: 'https://www.mha.gov.sg/media-room/newsroom/ministerial-statement-on-singapore-national-drug-control-policy/',
  },
  tambyahDeathPenalty: {
    label: 'Gutzy Asia: Paul Tambyah urges abolition of the death penalty (Oct 2023)',
    url: 'https://gutzy.asia/2023/10/27/dr-paul-tambyah-urges-immediate-abolishment-of-death-penalty-in-support-of-stopthekilling-campaign',
  },
  ndr2022: {
    label: 'Mothership: Full text of PM Lee’s National Day Rally remarks on 377A (Aug 2022)',
    url: 'https://mothership.sg/2022/08/pm-lee-377a-ndr2022-full-text/',
  },
  vote377a: {
    label: 'Mothership: Parliament repeals 377A and amends the Constitution (Nov 2022)',
    url: 'https://mothership.sg/2022/11/377a-repeal-constitution-amendment/',
  },
  wp377a: {
    label: 'Mothership: WP MPs split on 377A repeal (Nov 2022)',
    url: 'https://mothership.sg/2022/11/wp-mps-on-377a/',
  },
  sdp377a: {
    label: 'The Independent SG: SDP’s call to repeal 377A',
    url: 'https://theindependent.sg/sdps-call-to-repeal-section-377a-12-years-ago-recirculates-online/',
  },
  eipWiki: { label: 'Wikipedia: Ethnic Integration Policy', url: 'https://en.wikipedia.org/wiki/Ethnic_Integration_Policy' },

  // Global map
  gps: {
    label: 'Norris, P. (2020). Global Party Survey, 2019. Harvard Dataverse',
    url: 'https://doi.org/10.7910/DVN/WMGTNS',
  },
} satisfies Record<string, Source>;
