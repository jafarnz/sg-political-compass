/**
 * International reference parties for the "world map" view.
 *
 * Source: Norris, Pippa (2020). Global Party Survey, 2019. Harvard Dataverse,
 * https://doi.org/10.7910/DVN/WMGTNS — expert placements on 0–10 scales:
 *   economic = V11, public spending vs taxation:
 *              0 = strongly favours more public spending, 10 = strongly favours lower taxes
 *   social   = V6, social values:
 *              0 = liberal (expanded personal freedoms, democratic participation),
 *              10 = conservative (order, tradition, the state as a firm moral authority)
 *
 * V11 is used rather than the survey's general "role of the state" item (V4)
 * because it matches what our economic statements measure — taxes, spending
 * and support — and because on V4 all Singapore parties sit in a narrow band
 * (2.9–3.6), reflecting the state's unusually large role in housing, pensions
 * and business rather than the redistribution debate between them.
 *
 * Values are as surveyed in late 2019; parties' positions may have moved since.
 */
export interface GlobalParty {
  id: string;
  name: string;
  country: string;
  label: string;
  economic: number;
  social: number;
}

export const globalParties: GlobalParty[] = [
  { id: 'us-dem', name: 'Democratic Party', country: 'United States', label: 'US Democrats', economic: 2.38, social: 2.41 },
  { id: 'us-gop', name: 'Republican Party', country: 'United States', label: 'US Republicans', economic: 7.23, social: 8.29 },
  { id: 'uk-lab', name: 'Labour Party', country: 'United Kingdom', label: 'UK Labour', economic: 1.26, social: 2.47 },
  { id: 'uk-con', name: 'Conservative Party', country: 'United Kingdom', label: 'UK Conservatives', economic: 6.89, social: 7.1 },
  { id: 'de-spd', name: 'Social Democratic Party', country: 'Germany', label: 'Germany SPD', economic: 3.85, social: 3.77 },
  { id: 'de-cdu', name: 'Christian Democratic Union', country: 'Germany', label: 'Germany CDU', economic: 7.33, social: 7.5 },
  { id: 'de-gru', name: 'Alliance 90/The Greens', country: 'Germany', label: 'Germany Greens', economic: 2.93, social: 1.64 },
  { id: 'de-fdp', name: 'Free Democratic Party', country: 'Germany', label: 'Germany FDP', economic: 7.37, social: 3.42 },
  { id: 'jp-ldp', name: 'Liberal Democratic Party', country: 'Japan', label: 'Japan LDP', economic: 3.85, social: 8.26 },
  { id: 'in-bjp', name: 'Bharatiya Janata Party', country: 'India', label: 'India BJP', economic: 6.04, social: 8.88 },
  { id: 'in-inc', name: 'Indian National Congress', country: 'India', label: 'India Congress', economic: 3.28, social: 2.78 },
  { id: 'my-ph', name: 'Pakatan Harapan', country: 'Malaysia', label: 'Malaysia PH', economic: 5.28, social: 3.5 },
  { id: 'my-bn', name: 'Barisan Nasional', country: 'Malaysia', label: 'Malaysia BN', economic: 4.1, social: 7.88 },
  { id: 'tw-dpp', name: 'Democratic Progressive Party', country: 'Taiwan', label: 'Taiwan DPP', economic: 4.0, social: 3.76 },
  { id: 'au-lib', name: 'Liberal Party', country: 'Australia', label: 'Australia Lib.', economic: 7.85, social: 7.5 },
  { id: 'se-sap', name: 'Social Democratic Party', country: 'Sweden', label: 'Sweden SAP', economic: 3.22, social: 2.83 },
];
