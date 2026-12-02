export type Tier = 'free' | 'basic' | 'custom';
export type WorkKind = 'sample' | 'draft';

export interface WorkItem {
  slug: string;
  name: string;
  trade: string;
  kind: WorkKind;
  tier: Tier;
  summary: string;
  pages: string;
  languages: string;
  address: string;
  shows: string;
  liveHref: string;
  desktop: string;
  phone: string;
  /** Address painted in the browser frame. Not a real domain. */
  frameAddress: string;
}

export const work: WorkItem[] = [
  {
    slug: 'ladder-latch',
    name: 'Ladder & Latch',
    trade: 'Home repair',
    kind: 'sample',
    tier: 'free',
    summary:
      'A fictional handyman, on the free directory template: one page, the facts from a listing, and a way to get in touch.',
    pages: '1 directory page',
    languages: 'English. Languages for the free tier are not set.',
    address: 'ladder-and-latch.[our-domain]',
    shows: 'The free tier stays a directory page. It does not grow a custom layout.',
    liveHref: '/sample/ladder-latch/',
    desktop: '/work/shots/ladder-latch.png',
    phone: '/work/shots/ladder-latch-phone.png',
    frameAddress: 'ladder-and-latch.[our-domain]',
  },
  {
    slug: 'mango-door',
    name: 'Mango Door',
    trade: 'Cafe',
    kind: 'sample',
    tier: 'basic',
    summary:
      'A fictional cafe. Five pages, its own menu and hours, and an English / Thai switch. Not a real shop.',
    pages: '5 pages · home, menu, about, visit, contact',
    languages: 'English and Thai. Sample copy, not a translator’s pass.',
    address: 'A custom domain is part of Basic. The domain name is not chosen.',
    shows: 'Basic is the business’s own site: several pages, and more than one language.',
    liveHref: '/sample/mango-door/',
    desktop: '/work/shots/mango-door.png',
    phone: '/work/shots/mango-door-phone.png',
    frameAddress: 'mangodoor.example',
  },
  {
    slug: 'jasmine-hour',
    name: 'Jasmine Hour',
    trade: 'Massage',
    kind: 'sample',
    tier: 'basic',
    summary:
      'A fictional massage shop. Quiet layout, five pages, English and Thai. Not a clinic, and not a real shop.',
    pages: '5 pages · home, treatments, about, visit, contact',
    languages: 'English and Thai. Sample copy.',
    address: 'A custom domain is part of Basic. The domain name is not chosen.',
    shows: 'The same Basic shape as the cafe, with completely different type, color, and layout.',
    liveHref: '/sample/jasmine-hour/',
    desktop: '/work/shots/jasmine-hour.png',
    phone: '/work/shots/jasmine-hour-phone.png',
    frameAddress: 'jasminehour.example',
  },
  {
    slug: 'alley-rooms',
    name: 'Alley Rooms',
    trade: 'Guesthouse',
    kind: 'sample',
    tier: 'custom',
    summary:
      'A fictional guesthouse. A custom layout for rooms and a stay, not the directory template and not the five-page Basic shape.',
    pages: '4 pages · home, rooms, the house, visit',
    languages: 'English on this sample. Custom languages are not set.',
    address: 'Custom domain handling is not set for the Custom tier.',
    shows: 'Custom can leave the template: a night-colored house site, with rooms instead of a listing.',
    liveHref: '/sample/alley-rooms/',
    desktop: '/work/shots/alley-rooms.png',
    phone: '/work/shots/alley-rooms-phone.png',
    frameAddress: 'alleyrooms.example',
  },
  {
    slug: 'sunday-clay',
    name: 'Sunday Clay',
    trade: 'Pottery class',
    kind: 'sample',
    tier: 'custom',
    summary:
      'A fictional pottery studio. Classes, the room, and how to visit, set in type that is not the directory template.',
    pages: '4 pages · home, classes, the room, visit',
    languages: 'English on this sample. Custom languages are not set.',
    address: 'Custom domain handling is not set for the Custom tier.',
    shows: 'A second custom voice, so Custom does not mean one house style.',
    liveHref: '/sample/sunday-clay/',
    desktop: '/work/shots/sunday-clay.png',
    phone: '/work/shots/sunday-clay-phone.png',
    frameAddress: 'sundayclay.example',
  },
  {
    slug: 'cnxpole',
    name: 'CNX Pole',
    trade: 'Pole studio',
    kind: 'draft',
    tier: 'free',
    summary:
      'A real Chiang Mai studio. This page is a draft example. The owner has not approved it, and it is not a launch.',
    pages: '1 long page · schedule, prices, visit',
    languages: 'English, with a few Thai lines from the studio’s own public posts.',
    address: 'Drafted as a free-site example. The public address is not chosen.',
    shows: 'A real business can keep its own pink, photos, and type. CNX Web does not recolor it.',
    liveHref: '/sites/cnxpole/',
    desktop: '/work/shots/cnxpole.png',
    phone: '/work/shots/cnxpole-phone.png',
    frameAddress: 'cnxpole.[our-domain]',
  },
];

export const tierLabel: Record<Tier, string> = {
  free: 'Free',
  basic: 'Basic',
  custom: 'Custom',
};

export function bySlug(slug: string): WorkItem | undefined {
  return work.find((item) => item.slug === slug);
}
