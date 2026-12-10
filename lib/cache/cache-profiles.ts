
/**
 * Centralized cache lifetime profiles for the storefront.
 *
 * All durations are expressed in seconds.
 */

export const CACHE_PROFILES = {
  CATEGORIES: "storefrontCategories",
  PRODUCT_CATALOGUE: "storefrontProductCatalogue",
  PRODUCT_DETAILS: "storefrontProductDetails",
} as const;

export const CACHE_LIFE = {
  [CACHE_PROFILES.CATEGORIES]: {
    stale: 300,
    revalidate: 900,
    expire: 3600,
  },

  [CACHE_PROFILES.PRODUCT_CATALOGUE]: {
    stale: 30,
    revalidate: 300,
    expire: 900,
  },

  [CACHE_PROFILES.PRODUCT_DETAILS]: {
    stale: 30,
    revalidate: 60,
    expire: 300,
  },
};
