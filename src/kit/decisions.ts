import { exampleLinks } from './example-links';

/** Site-level choices. A template imports its own entry. Do not invent a second list in the page. */
export const decisions = {
  food: {
    tier: 'free',
    nav: [
      { label: 'Menu', href: '#menu' },
      { label: 'Hours', href: '#visit' },
      { label: 'Order', href: '#order' },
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
    tier: 'free',
    nav: [
      { label: 'Services', href: '#services' },
      { label: 'Fit', href: '#fit' },
      { label: 'Write', href: '#write' },
    ],
    action: { label: 'Write', href: '#write' },
    footer: [],
    privacy: '/kit/templates/solo/privacy/',
    google: false,
    credit: true,
    form: false,
    about: ['story/single', 'credentials/stack', 'practical/area'],
  },
  hospitality: {
    tier: 'free',
    nav: [
      { label: 'Rooms', href: '#rooms' },
      { label: 'Nearby', href: '#nearby' },
      { label: 'Ask', href: '#ask' },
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
