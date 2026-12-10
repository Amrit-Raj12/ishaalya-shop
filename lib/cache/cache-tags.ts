
/**
 * Centralized cache tags for public storefront data.
 *
 * These tags will be used for cache invalidation
 * when products or categories are updated.
 */

export const CACHE_TAGS = {
  categories: "categories",

  category: (slug: string) =>
    `category:${slug}`,

  products: "products",

  featuredProducts: "products:featured",

  product: (slug: string) =>
    `product:${slug}`,

  collection: (slug: string) =>
    `collection:${slug}`,
} as const;
