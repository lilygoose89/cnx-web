/** Say the job, then the shape, then where it sits. */

export const shapes = ['stack', 'row', 'split', 'band', 'single'] as const;

export type RecipeId = `${string}/${string}`;

export const food = [
  'hero/band',
  'story/single',
  'menu/stack',
  'benefits/stack',
  'social-proof/ratings',
  'showcase/single',
  'practical/payment',
  'book/row',
  'visit/split-google',
  'footer/row',
] as const;

export const wellness = [
  'hero/split',
  'treatments/stack',
  'story/team',
  'credentials/stack',
  'social-proof/testimonial',
  'cta/band',
  'visit/map',
  'footer/row',
] as const;

export const experiences = [
  'hero/single',
  'practical/facts',
  'schedule/dates',
  'social-proof/ratings',
  'showcase/single',
  'book/row',
  'faq/stack',
  'footer/row',
] as const;

export const solo = [
  'hero/single',
  'offer/prices',
  'fit/split',
  'practical/area',
  'credentials/stack',
  'social-proof/results',
  'process/stack',
  'cta/single',
  'faq/stack',
  'footer/single',
] as const;

export const hospitality = [
  'hero/band',
  'rooms/stack',
  'rooms/amenities',
  'showcase/single',
  'practical/policies',
  'visit/nearby',
  'book/row',
  'cta/single',
  'footer/row',
] as const;

/** The variant a template uses when you name the job and no shape. */
export const defaults = {
  food: 'hero/band',
  wellness: 'hero/split',
  experiences: 'hero/single',
  solo: 'hero/single',
  hospitality: 'hero/band',
} as const;
