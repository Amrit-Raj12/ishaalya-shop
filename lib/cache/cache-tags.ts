
/**
 * Centralized cache tags for public storefront data.
 */
export const CACHE_TAGS = {
  // Category catalogue.
  categories: "categories",

  // Individual category.
  category: (slug: string) =>
    `category:${slug}`,

  // Complete product catalogue.
  products: "products",

  // Homepage featured products.
  featuredProducts: "products:featured",

  // All individual product detail entries.
  productDetails: "products:details",

  // Individual product detail entry.
  product: (slug: string) =>
    `product:${slug}`,

  // Product details belonging to a category.
  categoryProducts: (slug: string) =>
    `category:${slug}:products`,

  // Collection-specific data.
  collection: (slug: string) =>
    `collection:${slug}`,
} as const;
