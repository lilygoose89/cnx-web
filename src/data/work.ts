export type Tier = 'free' | 'basic' | 'custom';
export type WorkKind = 'sample' | 'draft';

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

export const work: WorkItem[] = [
  {
    slug: 'mango-door',
    name: 'Mango Door',
    trade: 'Cafe',
    category: 'food',
    kind: 'sample',
    tier: 'basic',
    summary: 'A cafe page with the menu, the hours, and a way to message the shop. English and Thai.',
    pages: '5 pages · home, menu, about, visit, contact',
    languages: 'English and Thai on this sample. Which languages Basic includes is not set.',
    address: 'A custom domain is part of Basic. The domain name is not chosen.',
    youGet: 'Your menu, your photos, and your hours, in your colors.',
    liveHref: '/sample/mango-door/',
    desktop: '/work/shots/mango-door.png',
    phone: '/work/shots/mango-door-phone.png',
    frameAddress: 'mangodoor.example',
    photo: '/samples/mango/interior.jpg',
    mapsHours: 'Open · 08:00–16:00',
    mapsAddress: '18/4 Soi Arak, Chiang Mai',
    cta: { href: '/contact/', label: 'Ask about a Basic site like this' },
  },
  {
    slug: 'jasmine-hour',
    name: 'Jasmine Hour',
    trade: 'Massage',
    category: 'wellness',
    kind: 'sample',
    tier: 'basic',
    summary: 'A massage shop page: treatments, hours, and how to book a time on LINE.',
    pages: '5 pages · home, treatments, about, visit, contact',
    languages: 'English and Thai on this sample. Which languages Basic includes is not set.',
    address: 'A custom domain is part of Basic. The domain name is not chosen.',
    youGet: 'Your treatments and your prices, with a quiet page that is not the cafe layout.',
    liveHref: '/sample/jasmine-hour/',
    desktop: '/work/shots/jasmine-hour.png',
    phone: '/work/shots/jasmine-hour-phone.png',
    frameAddress: 'jasminehour.example',
    photo: '/samples/jasmine/spa.jpg',
    mapsHours: 'Open · 10:00–20:00',
    mapsAddress: 'Soi Banyan, Chiang Mai',
    cta: { href: '/contact/', label: 'Ask about a Basic site like this' },
  },
  {
    slug: 'cnxpole',
    name: 'CNX Pole',
    trade: 'Pole studio',
    category: 'wellness',
    kind: 'draft',
    tier: 'free',
    summary: 'A real Chiang Mai studio. The page is a draft. The owner has not approved it.',
    pages: '1 long page · schedule, prices, visit',
    languages: 'English, with a few Thai lines from the studio’s own public posts.',
    address: 'Drafted as a free-site example. The public address is not chosen.',
    youGet: 'The studio keeps its own pink, photos, and type. We do not recolor it.',
    liveHref: '/sites/cnxpole/',
    desktop: '/work/shots/cnxpole.png',
    phone: '/work/shots/cnxpole-phone.png',
    frameAddress: 'cnxpole.[our-domain]',
    photo: '/sites/cnxpole/studio-cover.png',
    mapsHours: 'See the weekly schedule',
    mapsAddress: '2nd floor, Chiang Mai Night Bazaar',
    cta: { href: '/free/', label: 'Claim a free website' },
  },
  {
    slug: 'sunday-clay',
    name: 'Sunday Clay',
    trade: 'Pottery class',
    category: 'classes',
    kind: 'sample',
    tier: 'basic',
    summary: 'A class page: what is on this week, what to bring, and where the room is.',
    pages: '4 pages · home, classes, the room, visit',
    languages: 'English on this sample. Which languages Basic includes is not set.',
    address: 'A custom domain is part of Basic. The domain name is not chosen.',
    youGet: 'The week’s classes, with photos of the work, in the studio’s own type.',
    liveHref: '/sample/sunday-clay/',
    desktop: '/work/shots/sunday-clay.png',
    phone: '/work/shots/sunday-clay-phone.png',
    frameAddress: 'sundayclay.example',
    photo: '/samples/clay/wheel.jpg',
    mapsHours: 'Classes on the weekly list',
    mapsAddress: 'Chiang Mai',
    cta: { href: '/contact/', label: 'Ask about a Basic site like this' },
  },
  {
    slug: 'alley-rooms',
    name: 'Alley Rooms',
    trade: 'Guesthouse',
    category: 'stays',
    kind: 'sample',
    tier: 'custom',
    summary: 'A guesthouse site with rooms, a photo gallery, a map, and a booking panel.',
    pages: '5 pages · home, rooms, the house, book, visit',
    languages: 'English on this sample. Languages for Custom are not set.',
    address: 'Custom domain handling is not set for the Custom tier.',
    youGet: 'More than a directory page: rooms, a gallery, a map, and a booking panel.',
    liveHref: '/sample/alley-rooms/',
    desktop: '/work/shots/alley-rooms.png',
    phone: '/work/shots/alley-rooms-phone.png',
    frameAddress: 'alleyrooms.example',
    photo: '/samples/alley/exterior.jpg',
    mapsHours: 'Check-in from 14:00',
    mapsAddress: 'A quiet soi, Chiang Mai',
    cta: { href: '/custom/', label: 'Ask about a custom build like this' },
  },
  {
    slug: 'ladder-latch',
    name: 'Ladder & Latch',
    trade: 'Home repair',
    category: 'services',
    kind: 'sample',
    tier: 'free',
    summary: 'One page for a handyman: the jobs, the hours, and a number to call.',
    pages: '1 directory page',
    languages: 'English. Languages for the free tier are not set.',
    address: 'ladder-and-latch.[our-domain]',
    youGet: 'One page on a shared domain, built from the listing.',
    liveHref: '/sample/ladder-latch/',
    desktop: '/work/shots/ladder-latch.png',
    phone: '/work/shots/ladder-latch-phone.png',
    frameAddress: 'ladder-and-latch.[our-domain]',
    photo: '/samples/ladder/tools.jpg',
    mapsHours: 'Mon–Sat · 09:00–17:00',
    mapsAddress: 'Chiang Mai city',
    cta: { href: '/free/', label: 'Claim a free site like this' },
  },
];

export const categoryLabel: Record<WorkItem['category'], string> = {
  food: 'Food & drink',
  wellness: 'Wellness',
  classes: 'Classes',
  stays: 'Stays',
  services: 'Services',
};

export const categoryOrder: WorkItem['category'][] = ['food', 'wellness', 'classes', 'stays', 'services'];

export const tierLabel: Record<Tier, string> = {
  free: 'Free',
  basic: 'Basic',
  custom: 'Custom',
};
