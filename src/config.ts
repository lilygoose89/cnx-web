/** True only for the GitHub Pages preview build (`PUBLIC_PREVIEW=true`). */
export const isPreview = import.meta.env.PUBLIC_PREVIEW === 'true';

/**
 * GA4 measurement ID, baked at build time.
 * Empty until Lily sets PUBLIC_GA_MEASUREMENT_ID. The consent banner
 * does not load Google when this is empty.
 */
export const gaMeasurementId = import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '';
