import type { Politician } from './types';
import { S } from './sources';

/**
 * Politicians included in the "closest politician" ranking.
 *
 * A politician's position on a statement is:
 *   1. their own record (something they said, voted for or championed), if we have one; otherwise
 *   2. their party's position.
 * Every record is sourced. Photos are free-licensed images from Wikimedia Commons.
 */
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const politicians: Politician[] = [
  // ─────────────────────────────── People's Action Party ───────────────────────────────
  {
    id: 'lawrence-wong',
    name: 'Lawrence Wong',
    party: 'pap',
    role: 'Prime Minister and Minister for Finance',
    bio: 'PAP Secretary-General and MP for Marsiling–Yew Tee GRC. Became Prime Minister in May 2024 and led the PAP to 65.6% of the vote in 2025.',
    photo: '/politicians/lawrence-wong.webp',
    photoCredit: {
      author: 'U.S. Secretary of Defense',
      license: 'Public domain',
      source: commons('Prime_Minister_of_Singapore_Lawrence_Wong_250530-D-PM193-4275_(2025).jpg'),
    },
    records: [
      {
        questionId: 'gst-hike',
        v: 2,
        note: 'As Finance Minister, rolled out the rise to 9% and told Parliament in 2024 that no further increase would be needed before 2030.',
        src: S.gst2030,
      },
      {
        questionId: 'wealth-tax',
        v: -1,
        note: 'Said in 2022 that a net wealth tax “is not easy to implement effectively”, and that wealth can easily move away.',
        src: S.wongWealthTax,
      },
      {
        questionId: 'ceca',
        v: -2,
        note: 'Moved the government’s 2021 jobs motion, arguing the issue “is not about local talent versus foreign talent”.',
        src: S.cecaDebate,
      },
      {
        questionId: 'dominant-party',
        v: 2,
        note: 'Asked voters in 2025 to back his team with a strong mandate at a “critical juncture”.',
        src: S.papLaunch,
      },
      {
        questionId: 'ministerial-pay',
        v: 2,
        note: 'Accepted the 2026 salary review, phasing in a first rise of up to 9% and pledging to donate his own increase for five years.',
        src: S.salary2026,
      },
    ],
  },
  {
    id: 'lee-hsien-loong',
    name: 'Lee Hsien Loong',
    party: 'pap',
    role: 'Senior Minister',
    bio: 'Prime Minister from 2004 to 2024. An MP since 1984, now for Ang Mo Kio GRC.',
    photo: '/politicians/lee-hsien-loong.webp',
    photoCredit: { author: 'Chensiyuan', license: 'CC BY-SA 4.0', source: commons('1_lee_hsien_loong_2026.jpg') },
    records: [
      {
        questionId: 'repeal-377a',
        v: 2,
        note: 'Announced at the 2022 National Day Rally that Section 377A would be repealed.',
        src: S.ndr2022,
      },
      {
        questionId: 'same-sex-marriage',
        v: -2,
        note: 'In the same speech, pledged to amend the Constitution to protect the definition of marriage between a man and a woman.',
        src: S.ndr2022,
      },
      {
        questionId: 'wealth-tax',
        v: -1,
        note: 'Said in 2021 that taxing wealth was desirable in principle but difficult to do in Singapore.',
        src: S.leeWealthTax,
      },
    ],
  },
  {
    id: 'k-shanmugam',
    name: 'K Shanmugam',
    party: 'pap',
    role: 'Senior Minister; Coordinating Minister for National Security and Minister for Home Affairs',
    bio: 'MP for Nee Soon GRC. Law Minister from 2008 to 2025 and the minister behind POFMA, FICA and the Racial Harmony Act.',
    photo: '/politicians/k-shanmugam.webp',
    photoCredit: { author: 'Chensiyuan', license: 'CC BY-SA 4.0', source: commons('1_shanmugam_2026.jpg') },
    records: [
      {
        questionId: 'death-penalty',
        v: 2,
        note: 'Told Parliament in 2024 that the death penalty is an effective deterrent and that removing it would bring more drugs into Singapore.',
        src: S.mhaDrugPolicy,
      },
      { questionId: 'pofma', v: 2, note: 'Introduced POFMA as Law Minister in 2019.', src: S.pofmaWiki },
      {
        questionId: 'fica',
        v: 2,
        note: 'Steered FICA through Parliament in 2021, defending it in a two-hour speech.',
        src: S.ficaWiki,
      },
      {
        questionId: 'harmony-laws',
        v: 2,
        note: 'His ministry’s Maintenance of Racial Harmony Act passed in 2025; he defended its restraining-order powers in the debate.',
        src: S.mhaRacialHarmony,
      },
    ],
  },
  {
    id: 'ong-ye-kung',
    name: 'Ong Ye Kung',
    party: 'pap',
    role: 'Coordinating Minister for Social Policies and Minister for Health',
    bio: 'MP for Sembawang GRC and Health Minister since 2021.',
    photo: '/politicians/ong-ye-kung.webp',
    photoCredit: {
      author: 'G20 Argentina',
      license: 'CC BY 2.0',
      source: commons('Ong_Ye_Kung_at_the_2018_G20_Education_Ministerial_Meeting.jpg'),
    },
    records: [
      {
        questionId: 'copayments',
        v: 2,
        note: 'Announced in 2025 that new insurance riders can no longer cover the minimum deductible, citing over-consumption and rising premiums.',
        src: S.mohRiders,
      },
      {
        questionId: 'ceca',
        v: -2,
        note: 'Rebutted claims in Parliament in 2021 that CECA lets Indian professionals work in Singapore freely.',
        src: S.cecaOng,
      },
    ],
  },
  {
    id: 'josephine-teo',
    name: 'Josephine Teo',
    party: 'pap',
    role: 'Minister for Digital Development and Information',
    bio: 'MP for Jalan Besar GRC. Manpower Minister from 2018 to 2021.',
    photo: '/politicians/josephine-teo.webp',
    photoCredit: {
      author: 'Ministry of Communications and Information, Singapore',
      license: 'CC BY-SA 4.0',
      source: commons('Josephine_Teo_at_AsiaTech_X_Artificial_Intelligence_(ATxAI),_Capella_Singapore,_31_May_2024_-_cropped.jpg'),
    },
    records: [
      {
        questionId: 'pofma',
        v: 2,
        note: 'As Manpower Minister, ordered POFMA corrections to the SDP’s claims about jobs in 2019 and rejected its application to cancel them.',
        src: S.momPofmaSdp,
      },
    ],
  },
  {
    id: 'desmond-lee',
    name: 'Desmond Lee',
    party: 'pap',
    role: 'Minister for Education',
    bio: 'MP for West Coast–Jurong West GRC. National Development Minister from 2020 to 2025.',
    photo: '/politicians/desmond-lee.webp',
    photoCredit: { author: 'Aerodynamically', license: 'CC0', source: commons('Desmond_Lee_at_a_URA_dialogue,_February_2025.jpg') },
    records: [
      {
        questionId: 'land-cost',
        v: -2,
        note: 'As National Development Minister, defended charging HDB the full market value of land, rejecting calls to price it lower.',
        src: S.desmondLeeLand,
      },
    ],
  },
  {
    id: 'tan-see-leng',
    name: 'Tan See Leng',
    party: 'pap',
    role: 'Minister for Trade and Industry (Energy and Industry)',
    bio: 'MP for Marine Parade–Braddell Heights GRC. Manpower Minister from 2021 to 2026.',
    photo: '/politicians/tan-see-leng.webp',
    photoCredit: {
      author: 'The Daily Ketchup',
      license: 'CC BY 4.0',
      source: commons(
        'What_the_Middle_East_Conflict_REALLY_Means_for_SG..._(Ft._Min._Tan_See_Leng)_-DailyKetchup_EP522_0-44_screenshot_(cropped).png',
      ),
    },
    records: [
      {
        questionId: 'pmet-locals',
        v: -1,
        note: 'As Manpower Minister, called PSP’s 2021 proposals for tighter curbs on foreign professionals short-sighted; later introduced the COMPASS framework.',
        src: S.tanSeeLengJobs,
      },
      {
        questionId: 'redundancy-insurance',
        v: -1,
        note: 'Launched the taxpayer-funded SkillsFuture Jobseeker Support scheme rather than a contribution-based insurance scheme.',
        src: S.momJobseeker,
      },
    ],
  },

  // ─────────────────────────────────── Workers' Party ───────────────────────────────────
  {
    id: 'pritam-singh',
    name: 'Pritam Singh',
    party: 'wp',
    role: 'WP Secretary-General; MP for Aljunied GRC',
    bio: 'Leader of the Opposition from 2020 until January 2026, when Parliament voted that his conviction for lying to a parliamentary committee made him unsuitable for the post. He maintains his innocence and remains WP chief.',
    photo: '/politicians/pritam-singh.webp',
    photoCredit: {
      author: "The Workers' Party of Singapore",
      license: 'CC BY-SA 4.0',
      source: commons('Pritam_Singh_Singapore_4_(cropped).jpg'),
    },
    records: [
      {
        questionId: 'minimum-wage',
        v: 2,
        note: 'Said in 2020 it is “not acceptable” for any Singaporean to earn less than $1,300 a month, calling for a universal minimum wage.',
        src: S.pritamMinWage,
      },
      {
        questionId: 'redundancy-insurance',
        v: 2,
        note: 'Repeated the WP’s call for redundancy insurance in his 2024 May Day message.',
        src: S.wpManifesto,
      },
      {
        questionId: 'dominant-party',
        v: -2,
        note: 'Argues that a “loyal opposition” is part of Singapore’s political system “by design”.',
        src: S.wpManifesto,
      },
      {
        questionId: 'ministerial-pay',
        v: -1,
        note: 'In the 2026 debate, backed the cap on increases but kept the WP’s preferred formula linking ministers’ pay to MPs’ and senior civil servants’ pay.',
        src: S.wpSalary2026,
      },
    ],
  },
  {
    id: 'sylvia-lim',
    name: 'Sylvia Lim',
    party: 'wp',
    role: 'WP Chair; MP for Aljunied GRC',
    bio: 'Has chaired the WP since 2003 and been in Parliament since 2006. A former police officer and law lecturer.',
    photo: '/politicians/sylvia-lim.webp',
    photoCredit: { author: "The Workers' Party of Singapore", license: 'CC BY-SA 4.0', source: commons('Sylvia_Lim_4_(cropped).jpg') },
    records: [
      {
        questionId: 'same-sex-marriage',
        v: 0,
        note: 'Abstained in the 2022 vote on the constitutional amendment protecting the definition of marriage.',
        src: S.vote377a,
      },
    ],
  },
  {
    id: 'jamus-lim',
    name: 'Jamus Lim',
    party: 'wp',
    role: 'MP for Sengkang GRC',
    bio: 'Economist and associate professor, elected in 2020. One of the WP’s leading voices on economic policy.',
    photo: '/politicians/jamus-lim.webp',
    photoCredit: { author: 'Justanothersgwikieditor', license: 'CC BY-SA 4.0', source: commons('Jamus_Lim_in_2025.jpg') },
    records: [
      {
        questionId: 'minimum-wage',
        v: 2,
        note: 'Argued in Parliament in 2020 that studies show a minimum wage can work, rejecting “folksy wisdom” that it kills jobs.',
        src: S.jamusMinWage,
      },
    ],
  },
  {
    id: 'he-ting-ru',
    name: 'He Ting Ru',
    party: 'wp',
    role: 'MP for Sengkang GRC',
    bio: 'Lawyer, elected in 2020. Has pushed for anti-discrimination laws and equal parental leave.',
    photo: '/politicians/he-ting-ru.webp',
    photoCredit: { author: "The Workers' Party of Singapore", license: 'CC BY-SA 4.0', source: commons('He_Ting_Ru_3_(cropped).jpg') },
    records: [
      { questionId: 'fica', v: -2, note: 'Spoke against FICA in the 2021 debate.', src: S.heTingRuFica },
      {
        questionId: 'same-sex-marriage',
        v: 0,
        note: 'Abstained in the 2022 vote on the constitutional amendment protecting the definition of marriage.',
        src: S.vote377a,
      },
    ],
  },
  {
    id: 'gerald-giam',
    name: 'Gerald Giam',
    party: 'wp',
    role: 'MP for Aljunied GRC',
    bio: 'NCMP from 2011 to 2015 and elected MP since 2020.',
    photo: '/politicians/gerald-giam.webp',
    photoCredit: { author: "The Workers' Party of Singapore", license: 'CC BY-SA 4.0', source: commons('Gerald_Giam_1_(cropped).jpg') },
    records: [
      {
        questionId: 'repeal-377a',
        v: -2,
        note: 'One of three MPs who voted against repealing 377A in 2022, after the WP lifted its whip.',
        src: S.wp377a,
      },
    ],
  },
  {
    id: 'dennis-tan',
    name: 'Dennis Tan',
    party: 'wp',
    role: 'MP for Hougang SMC',
    bio: 'Lawyer; NCMP from 2015 and MP for Hougang since 2020.',
    photo: '/politicians/dennis-tan.webp',
    photoCredit: { author: 'S5A-0043', license: 'CC BY 4.0', source: commons('Dennis_Tan,_Singaporean_general_election_2025.jpg') },
    records: [
      {
        questionId: 'repeal-377a',
        v: -2,
        note: 'One of three MPs who voted against repealing 377A in 2022, after the WP lifted its whip.',
        src: S.wp377a,
      },
    ],
  },

  // ───────────────────────────────── Progress Singapore Party ─────────────────────────────────
  {
    id: 'leong-mun-wai',
    name: 'Leong Mun Wai',
    party: 'psp',
    role: 'PSP Secretary-General',
    bio: 'Non-Constituency MP from 2020 to 2025 and the PSP’s most prominent critic of foreign-talent policy.',
    photo: '/politicians/leong-mun-wai.webp',
    photoCredit: {
      author: 'ZKang123',
      license: 'CC BY-SA 4.0',
      source: commons('Leong_Mun_Wai_at_2026_Labour_Day_Rally_in_Hong_Lim_Park_(66774).jpg'),
    },
    records: [
      {
        questionId: 'ceca',
        v: 2,
        note: 'Led the PSP’s 2021 parliamentary motion on anxiety over foreign-talent policy and has been CECA’s most prominent critic.',
        src: S.cecaDebate,
      },
      {
        questionId: 'pmet-locals',
        v: 2,
        note: 'Proposed in 2021 raising the Employment Pass qualifying salary to $10,000.',
        src: S.lmwEp,
      },
      {
        questionId: 'land-cost',
        v: 2,
        note: 'Champions the PSP’s plan to sell new flats without charging for the land.',
        src: S.pspManifesto,
      },
      { questionId: 'repeal-377a', v: 2, note: 'Voted for repealing 377A in 2022.', src: S.vote377a },
    ],
  },
  {
    id: 'hazel-poa',
    name: 'Hazel Poa',
    party: 'psp',
    role: 'PSP leader; NCMP 2020–2025',
    bio: 'Served as a Non-Constituency MP from 2020 to 2025 and has been one of the PSP’s main voices on fiscal policy.',
    photo: '/politicians/hazel-poa.webp',
    photoCredit: { author: 'Hazel Poa', license: 'CC0', source: commons('Hazel_Poa.jpg') },
    records: [
      {
        questionId: 'reserves',
        v: 2,
        note: 'Proposed counting land-sale proceeds as revenue spread over each lease; then-PM Lee called it “not an unthinkable proposition”.',
        src: S.pspManifesto,
      },
      {
        questionId: 'harmony-laws',
        v: 1,
        note: 'Supported the 2025 Racial Harmony Act while asking for a fair balance with free expression.',
        src: S.racialHarmonyPassed,
      },
      { questionId: 'repeal-377a', v: 2, note: 'Voted for repealing 377A in 2022.', src: S.vote377a },
      {
        questionId: 'same-sex-marriage',
        v: 0,
        note: 'Argued that a national referendum should decide the definition of marriage, and voted against the 2022 amendment.',
        src: S.vote377a,
      },
    ],
  },
  {
    id: 'tan-cheng-bock',
    name: 'Tan Cheng Bock',
    party: 'psp',
    role: 'PSP founder and Chairman',
    bio: 'PAP MP for Ayer Rajah from 1980 to 2006. Narrowly lost the 2011 presidential election and founded the PSP in 2019.',
    photo: '/politicians/tan-cheng-bock.webp',
    photoCredit: {
      author: 'Tdxiang (Tan Ding Xiang)',
      license: 'CC BY-SA 3.0',
      source: commons('Dr-Tan-Cheng-Bock-at-Nomination-Centre-1.jpg'),
    },
    records: [
      {
        questionId: 'dominant-party',
        v: -2,
        note: 'Urged voters in 2025 to elect opposition MPs who would “keep the PAP in check”.',
        src: S.pspManifesto,
      },
    ],
  },

  // ─────────────────────────────── Singapore Democratic Party ───────────────────────────────
  {
    id: 'chee-soon-juan',
    name: 'Chee Soon Juan',
    party: 'sdp',
    role: 'SDP Secretary-General',
    bio: 'Neuropsychologist who has led the SDP since 1993. Took 46.8% in Sembawang West SMC in 2025.',
    photo: '/politicians/chee-soon-juan.webp',
    photoCredit: {
      author: 'ZKang123',
      license: 'CC BY-SA 4.0',
      source: commons('Chee_Soon_Juan_at_2026_Labour_Day_Rally_in_Hong_Lim_Park.jpg'),
    },
    records: [
      {
        questionId: 'protests',
        v: 2,
        note: 'Has been fined and jailed for speaking in public and protesting without a permit.',
        src: S.cheeWiki,
      },
      { questionId: 'isa', v: -2, note: 'Said in 2011 that the times demanded the ISA be abolished.', src: S.cheeIsa },
      { questionId: 'grc', v: 2, note: 'Launched a 2025 petition calling for GRCs to be scrapped.', src: S.sdpPetition },
      {
        questionId: 'ebrc',
        v: 2,
        note: 'The same petition calls for the Elections Department to be moved out of the PMO.',
        src: S.sdpPetition,
      },
    ],
  },
  {
    id: 'paul-tambyah',
    name: 'Paul Tambyah',
    party: 'sdp',
    role: 'SDP Chairman',
    bio: 'Infectious-diseases specialist and professor of medicine.',
    photo: '/politicians/paul-tambyah.webp',
    photoCredit: { author: 'Actuall7', license: 'CC0', source: commons('Paul_Tambyah,_2025_(cropped).jpg') },
    records: [
      {
        questionId: 'death-penalty',
        v: -2,
        note: 'Called in 2023 for the death penalty to be abolished immediately.',
        src: S.tambyahDeathPenalty,
      },
      {
        questionId: 'pofma',
        v: -2,
        note: 'Called the Manpower Ministry’s 2019 POFMA orders against the SDP “not appropriate”.',
        src: S.tambyahPofma,
      },
    ],
  },

  // ────────────────────────────────────── Other parties ──────────────────────────────────────
  {
    id: 'ravi-philemon',
    name: 'Ravi Philemon',
    party: 'rdu',
    role: 'RDU Secretary-General',
    bio: 'Co-founded Red Dot United in 2020 after leaving the PSP.',
    photo: '/politicians/ravi-philemon.webp',
    photoCredit: { author: "Jnzl's Photos", license: 'CC BY 2.0', source: commons('Ravi_Philemon,_GE_2015_(cropped).jpg') },
    records: [],
  },
  {
    id: 'goh-meng-seng',
    name: 'Goh Meng Seng',
    party: 'ppp',
    role: 'PPP Secretary-General',
    bio: 'Founded the People’s Power Party in 2015; previously a WP candidate and NSP secretary-general.',
    photo: '/politicians/goh-meng-seng.webp',
    photoCredit: { author: 'ZKang123', license: 'CC BY-SA 4.0', source: commons('Goh_Meng_Seng,_GE2025_(cropped).jpg') },
    records: [],
  },
  {
    id: 'spencer-ng',
    name: 'Spencer Ng',
    party: 'nsp',
    role: 'NSP Secretary-General',
    bio: 'Leads the National Solidarity Party, which contested GE2025 on a centrist reform platform.',
    photo: '/politicians/spencer-ng.webp',
    photoCredit: {
      author: 'Aidanic',
      license: 'CC0',
      source: commons('Spencer_Ng_at_NSP_walkabout_in_Sembawang_on_6_Apr_2025.png'),
    },
    records: [],
  },
];

export const politicianById = Object.fromEntries(politicians.map((p) => [p.id, p])) as Record<string, Politician>;
