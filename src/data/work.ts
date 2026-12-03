export type Tier = 'free' | 'basic' | 'custom';
export type WorkKind = 'sample' | 'client';

export interface WorkItem {
  slug: string;
  name: string;
  trade: string;
  category: 'food' | 'wellness' | 'classes' | 'stays' | 'services';
  kind: WorkKind;
  tier: Tier;
  summary: string;
  pages: string;
  languages: string;
  address: string;
  youGet: string;
  liveHref: string;
  desktop: string;
  phone: string;
  frameAddress: string;
  photo: string;
  mapsHours: string;
  mapsAddress: string;
  cta: { href: string; label: string };
}

export const pastClients = [
  {
    slug: 'eco-trails',
    name: 'Ethnic Hilltribe Eco Trails',
    facts: 'Treks and tours, Chiang Mai. Built 2018.',
    pages: 'Home, tours and treks, about, gallery, blog, booking.',
    address: 'ethnichilltribeecotrails.com',
    image: '/work/clients/eco-trails.webp',
    avif: '/work/clients/eco-trails.avif',
  },
  {
    slug: 'rosy-cheeks',
    name: 'Rosy Cheeks',
    facts: 'Restaurant, Chiang Mai. Built 2017.',
    pages: 'Menu, about, gallery, delivery, news.',
    address: 'Rosy Cheeks',
    image: '/work/clients/rosy-cheeks.webp',
    avif: '/work/clients/rosy-cheeks.avif',
  },
  {
    slug: 'bep',
    name: 'BEP Bicycle Courier',
    facts: 'Courier service, Chiang Mai. Built 2018.',
    pages: 'English and Thai, delivery map, pricing.',
    address: 'bep.delivery',
    image: '/work/clients/bep.webp',
    avif: '/work/clients/bep.avif',
  },
  {
    slug: 'your-thai-va',
    name: 'Your Thai VA',
    facts: 'Virtual assistant, Thailand. Built 2018.',
    pages: 'One page: services, references, contact.',
    address: 'yourthaiva.com',
    image: '/work/clients/yourthaiva.webp',
    avif: '/work/clients/yourthaiva.avif',
  },
  {
    slug: 'chiang-mai-lawyer',
    name: 'Chiang Mai Lawyer Online',
    facts: 'Lawyer and notary, Chiang Mai. Built 2020.',
    pages: 'English and Thai.',
    address: 'chiangmailawyer.online',
    image: '/work/clients/aom.webp',
    avif: '/work/clients/aom.avif',
  },
];

export const work: WorkItem[] = [
  {
    slug: 'cnxpole',
    name: 'CNX Pole',
    trade: 'Pole studio',
    category: 'wellness',
    kind: 'client',
    tier: 'free',
    summary: 'Pole dance and fitness in Chiang Mai. Classes, prices, and how to visit, in the studio’s own look.',
    pages: '1 long page · schedule, prices, visit',
    languages: 'English, with a few Thai lines from the studio’s own public posts.',
    address: 'An address on the CNXweb domain.',
    youGet: 'The studio keeps its own pink, photos, and type. We do not recolor it.',
    liveHref: '/sites/cnxpole/',
    desktop: '/work/shots/cnxpole.png',
    phone: '/work/shots/cnxpole-phone.png',
    frameAddress: 'CNXweb domain',
    photo: '/sites/cnxpole/studio-cover.png',
    mapsHours: 'See the weekly schedule',
    mapsAddress: '2nd floor, Chiang Mai Night Bazaar',
    cta: { href: '/free/', label: 'Claim a free website' },
  },
];

export const tierLabel: Record<Tier, string> = {
  free: 'Free',
  basic: 'Basic',
  custom: 'Custom',
};

export const studioLabel = 'Our own studio · built to the free-site spec';
