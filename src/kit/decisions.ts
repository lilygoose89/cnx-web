import { exampleLinks } from './example-links';
import { u } from '../lib/url';

/** Site-level choices. A template imports its own entry. Do not invent a second list in the page. */
export const decisions = {
  food: {
    tier: 'free',
    nav: [
      { label: 'Menu', href: '#menu' },
      { label: 'Hours', href: '#visit' },
      { label: 'Order', href: '#order' },
      { label: 'About', href: '/kit/templates/food/about/' },
    ],
    action: { label: 'Order', href: '#order' },
    footer: [
      { title: 'Visit', links: [{ label: 'Hours', href: '#visit' }, { label: 'Address', href: '#visit' }] },
      { title: 'Order', links: [{ label: 'Grab', href: exampleLinks.grab }, { label: 'LINE MAN', href: exampleLinks.lineMan }, { label: 'foodpanda', href: exampleLinks.foodpanda }] },
      { title: 'Menu', links: [{ label: 'On the board', href: '#menu' }] },
    ],
    privacy: '/kit/templates/food/privacy/',
    google: true,
    credit: true,
    form: false,
    about: ['story/single', 'visit/split-google'],
  },
  wellness: {
    tier: 'free',
    nav: [
      { label: 'Treatments', href: '#treatments' },
      { label: 'Book', href: '#book' },
      { label: 'Visit', href: '#visit' },
      { label: 'About', href: '/kit/templates/wellness/about/' },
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
  },
  experiences: {
    tier: 'free',
    nav: [
      { label: 'Schedule', href: '#schedule' },
      { label: 'Book', href: '#book' },
      { label: 'FAQ', href: '#faq' },
      { label: 'About', href: '/kit/templates/experiences/about/' },
    ],
    action: { label: 'Book', href: '#book' },
    footer: [
      { title: 'The walk', links: [{ label: 'Saturday', href: '#schedule' }, { label: 'Meeting point', href: '#schedule' }] },
      { title: 'Book', links: [{ label: 'Klook', href: exampleLinks.klook }, { label: 'GetYourGuide', href: exampleLinks.getYourGuide }, { label: 'Viator', href: exampleLinks.viator }] },
      { title: 'Questions', links: [{ label: 'Before you book', href: '#faq' }] },
    ],
    privacy: '/kit/templates/experiences/privacy/',
    google: true,
    credit: true,
    form: false,
    about: ['practical/facts', 'schedule/dates'],
  },
  solo: {
    tier: 'basic',
    nav: [
      { label: 'Services', href: '#services' },
      { label: 'Fit', href: '#fit' },
      { label: 'Write', href: '#write' },
      { label: 'About', href: '/kit/templates/solo/about/' },
    ],
    action: { label: 'Write', href: '#write' },
    footer: [],
    privacy: '/kit/templates/solo/privacy/',
    google: false,
    credit: false,
    form: true,
    about: ['story/single', 'credentials/stack', 'practical/area'],
  },
  hospitality: {
    tier: 'free',
    nav: [
      { label: 'Rooms', href: '#rooms' },
      { label: 'Nearby', href: '#nearby' },
      { label: 'Ask', href: '#ask' },
      { label: 'About', href: '/kit/templates/hospitality/about/' },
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
  },
} as const;

type SiteName = keyof typeof decisions;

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
  };
}
