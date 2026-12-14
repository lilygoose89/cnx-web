import { exampleLinks } from './example-links';
import { u } from '../lib/url';

/**
 * Site-level choices. A template imports its own entry. Do not invent a second list in the page.
 * Free and paid use the same blocks. Paid is more pages (Free is one, Basic is about five), a form, quote/request, no CNXweb credit, and the owner directs the choices and the edits.
 * A mark renders when the client has one. A photo hero renders when a good photo exists. Neither depends on the tier.
 */
export const decisions = {
  food: {
    tier: 'free',
    name: 'North Gate Kitchen',
    line: 'Chicken khao soi, north of the old city.',
    channel: { label: 'LINE', href: exampleLinks.line },
    address: '18 Chang Phuak Soi 2, Chiang Mai',
    languagesSpoken: ['Thai', 'English'],
    endpoint: '',
    replyChannels: ['LINE', 'WhatsApp', 'Instagram'],
    nav: [
      { label: 'Menu', href: '#menu' },
      { label: 'Hours', href: '#visit' },
      { label: 'About', href: '#story' },
    ],
    action: { label: 'Order', href: '#order' },
    footer: [
      { title: 'Visit', links: [{ label: 'Hours', href: '#visit' }, { label: 'Address', href: '#visit' }] },
      { title: 'Order', links: [{ label: 'Grab', href: exampleLinks.grab }, { label: 'LINE MAN', href: exampleLinks.lineMan }, { label: 'foodpanda', href: exampleLinks.foodpanda }] },
      { title: 'Menu', links: [{ label: 'On the board', href: '#menu' }] },
    ],
    privacy: '/kit/templates/food/privacy/',
    google: false,
    credit: true,
    form: false,
    about: ['story/single', 'visit/split-google'],
    noun: 'shop',
    owner: 'Mai Chaichana',
    updated: '12 December 2026',
    analytics: false,
    embed: true,
    platforms: ['Grab', 'LINE MAN', 'foodpanda'],
  },
  wellness: {
    tier: 'free',
    name: 'Palm Lane Massage',
    line: 'Two rooms, off Nimman.',
    channel: { label: 'LINE', href: exampleLinks.line },
    address: '42 Soi 9, Nimmanhaemin, Chiang Mai',
    languagesSpoken: ['Thai', 'English'],
    endpoint: '',
    replyChannels: ['LINE', 'WhatsApp'],
    nav: [
      { label: 'Treatments', href: '#treatments' },
      { label: 'Visit', href: '#visit' },
      { label: 'About', href: '#story' },
    ],
    action: { label: 'Book', href: '#book' },
    footer: [
      { title: 'Visit', links: [{ label: 'Hours', href: '#visit' }, { label: 'Address', href: '#visit' }] },
      { title: 'Book', links: [{ label: 'LINE', href: exampleLinks.line }] },
      { title: 'Treatments', links: [{ label: 'The list', href: '#treatments' }] },
    ],
    privacy: '/kit/templates/wellness/privacy/',
    google: false,
    credit: true,
    form: false,
    about: ['story/team', 'credentials/stack', 'visit/map'],
    noun: 'shop',
    owner: 'Pim Srisuk',
    updated: '12 December 2026',
    analytics: false,
    embed: false,
    platforms: [],
  },
  experiences: {
    tier: 'free',
    name: 'Old Wall Walks',
    line: 'Two hours, eight people, north wall.',
    channel: { label: 'Klook', href: exampleLinks.klook },
    address: 'Chang Phuak Gate, Chiang Mai',
    languagesSpoken: ['English', 'Thai'],
    endpoint: '',
    replyChannels: ['Klook'],
    nav: [
      { label: 'Schedule', href: '#schedule' },
      { label: 'FAQ', href: '#faq' },
      { label: 'About', href: '#story' },
    ],
    action: { label: 'Book', href: '#book' },
    footer: [
      { title: 'The walk', links: [{ label: 'Saturday', href: '#schedule' }, { label: 'Meeting point', href: '#schedule' }] },
      { title: 'Book', links: [{ label: 'Klook', href: exampleLinks.klook }, { label: 'GetYourGuide', href: exampleLinks.getYourGuide }, { label: 'Viator', href: exampleLinks.viator }] },
      { title: 'Questions', links: [{ label: 'Before you book', href: '#faq' }] },
    ],
    privacy: '/kit/templates/experiences/privacy/',
    google: false,
    credit: true,
    form: false,
    about: ['practical/facts', 'schedule/dates'],
    noun: 'walk',
    owner: 'Siriwat Pong',
    updated: '12 December 2026',
    analytics: false,
    embed: false,
    platforms: ['Klook', 'GetYourGuide', 'Viator'],
  },
  solo: {
    tier: 'basic',
    name: 'Lantern Visa Desk',
    line: 'One desk. Form checks, not legal advice.',
    channel: { label: 'LINE', href: exampleLinks.line },
    address: 'Old city, Chiang Mai',
    languagesSpoken: ['English', 'Thai'],
    endpoint: '',
    replyChannels: ['Email', 'WhatsApp', 'Messenger', 'LINE', 'Phone'],
    replyTime: 'within two working days',
    contact: '/kit/templates/solo/about/#contact',
    mark: '/kit/marks/solo.svg', // this client has a logo. A free site with a logo uses the same field.
    nav: [
      { label: 'Services', href: '#services' },
      { label: 'Fit', href: '#fit' },
      { label: 'About', href: '/kit/templates/solo/about/' },
    ],
    action: { label: 'Write', href: '/kit/templates/solo/about/#contact' },
    footer: [],
    privacy: '/kit/templates/solo/privacy/',
    google: false,
    credit: false,
    form: true,
    about: ['story/single', 'credentials/stack', 'practical/area'],
    noun: 'desk',
    owner: 'Mali Chaichana',
    updated: '12 December 2026',
    analytics: false,
    embed: false,
    platforms: [],
  },
  hospitality: {
    tier: 'free',
    name: 'Canal House Rooms',
    line: 'Two rooms by the north moat.',
    channel: { label: 'LINE', href: exampleLinks.line },
    address: '9 Soi Wat Lok Molee, Chiang Mai',
    languagesSpoken: ['Thai', 'English'],
    endpoint: '',
    replyChannels: ['WhatsApp', 'Email'],
    nav: [
      { label: 'Rooms', href: '#rooms' },
      { label: 'Nearby', href: '#nearby' },
      { label: 'About', href: '#story' },
    ],
    action: { label: 'Ask', href: '#ask' },
    footer: [
      { title: 'Stay', links: [{ label: 'Rooms', href: '#rooms' }, { label: 'Check-in', href: '#nearby' }] },
      { title: 'Around', links: [{ label: 'Nearby', href: '#nearby' }, { label: 'Address', href: '#nearby' }] },
      { title: 'Ask', links: [{ label: 'Airbnb', href: exampleLinks.airbnb }, { label: 'Booking.com', href: exampleLinks.booking }, { label: 'Agoda', href: exampleLinks.agoda }] },
    ],
    privacy: '/kit/templates/hospitality/privacy/',
    google: false,
    credit: true,
    form: false,
    about: ['rooms/stack', 'visit/nearby'],
    noun: 'house',
    owner: 'Niran Wong',
    updated: '12 December 2026',
    analytics: false,
    embed: false,
    platforms: ['Airbnb', 'Booking.com', 'Agoda'],
  },
} as const;

export type SiteName = keyof typeof decisions;

/** Same nav, action, and footer on every page of a template. Hash links point at the home page. */
export function placed(site: SiteName) {
  const home = `/kit/templates/${site}/`;
  const href = (value: string) => u(value.startsWith('#') ? `${home}${value}` : value);
  const entry = decisions[site];
  return {
    links: entry.nav.map((item) => ({ label: item.label, href: href(item.href) })),
    action: { label: entry.action.label, href: href(entry.action.href) },
    columns: entry.footer.map((column) => ({
      title: column.title,
      links: column.links.map((link) => ({ label: link.label, href: href(link.href) })),
    })),
    channel: entry.channel,
    mark: 'mark' in entry ? entry.mark : '',
  };
}
