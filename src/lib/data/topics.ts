import type { Topic, TopicId } from './types';

export const topics: Topic[] = [
  {
    id: 'tax',
    label: 'Taxes & cost of living',
    short: 'Taxes',
    blurb: 'Who pays, and how: GST, exemptions and taxing wealth.',
  },
  {
    id: 'economy',
    label: 'Reserves, business & climate',
    short: 'Economy',
    blurb: 'How much to save, how big a role the state plays in business, and how fast to decarbonise.',
  },
  {
    id: 'work',
    label: 'Jobs & wages',
    short: 'Jobs',
    blurb: 'Wage floors and what happens when workers lose their jobs.',
  },
  {
    id: 'housing',
    label: 'Housing',
    short: 'Housing',
    blurb: 'How HDB flats are priced, sold and allocated.',
  },
  {
    id: 'care',
    label: 'Healthcare, welfare & retirement',
    short: 'Welfare',
    blurb: 'Who pays for healthcare and old age, and how help is given.',
  },
  {
    id: 'immigration',
    label: 'Immigration & population',
    short: 'Immigration',
    blurb: 'Foreign talent, new citizens and how open Singapore should be.',
  },
  {
    id: 'democracy',
    label: 'Democracy & elections',
    short: 'Democracy',
    blurb: 'How MPs are elected, how power is checked and how leaders are paid.',
  },
  {
    id: 'rights',
    label: 'Rights & freedoms',
    short: 'Rights',
    blurb: 'Speech, assembly and the state’s security powers.',
  },
  {
    id: 'society',
    label: 'Society & values',
    short: 'Values',
    blurb: 'Crime and punishment, sexuality and marriage, and race.',
  },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t])) as Record<TopicId, Topic>;
