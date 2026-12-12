/** Per-site map key. Set PUBLIC_GOOGLE_MAPS_EMBED_KEY in the environment. Never paste a key here. */
export const mapsEmbedKey = import.meta.env.PUBLIC_GOOGLE_MAPS_EMBED_KEY ?? '';

export const sites = {
  food: { placeId: '', mapsEmbedKey },
  wellness: { placeId: '', mapsEmbedKey },
  experiences: { placeId: '', mapsEmbedKey },
  solo: { placeId: '', mapsEmbedKey },
  hospitality: { placeId: '', mapsEmbedKey },
} as const;
