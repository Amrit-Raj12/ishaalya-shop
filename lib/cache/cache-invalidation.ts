
import "server-only";

import { revalidateTag } from "next/cache";

import { CACHE_TAGS } from "./cache-tags";

/**
 * Supported cache invalidation strategies.
 */
export type CacheInvalidationMode =
  | "immediate"
  | "background";

/**
 * Product mutation invalidation options.
 */
export interface ProductInvalidationOptions {
  slug: string;

  // Required when a product slug changes.
  previousSlug?: string;

  mode?: CacheInvalidationMode;
}

/**
 * Category mutation invalidation options.
 */
export interface CategoryInvalidationOptions {
  slug: string;

  // Required when a category slug changes.
  previousSlug?: string;

  mode?: CacheInvalidationMode;
}

/**
 * Invalidate a unique set of cache tags.
 *
 * Must be called from a supported mutation context,
 * such as a Route Handler or Server Action.
 */
function invalidateTags(
  tags: readonly string[],
  mode: CacheInvalidationMode = "immediate"
): void {
  const uniqueTags = new Set(tags);

  for (const tag of uniqueTags) {
    if (mode === "background") {
      revalidateTag(tag, "max");
    } else {
      revalidateTag(tag, { expire: 0 });
    }
  }
}

/**
 * Invalidate the public category catalogue.
 */
export function invalidateCategories(
  mode: CacheInvalidationMode = "immediate"
): void {
  invalidateTags(
    [CACHE_TAGS.categories],
    mode
  );
}

/**
 * Invalidate the public product catalogue.
 *
 * Featured products share the same cached entry.
 */
export function invalidateProductCatalogue(
  mode: CacheInvalidationMode = "immediate"
): void {
  invalidateTags(
    [
      CACHE_TAGS.products,
      CACHE_TAGS.featuredProducts,
    ],
    mode
  );
}

/**
 * Invalidate one product and the catalogue
 * affected by its mutation.
 */
export function invalidateProduct({
  slug,
  previousSlug,
  mode = "immediate",
}: ProductInvalidationOptions): void {
  const tags: string[] = [
    CACHE_TAGS.products,
    CACHE_TAGS.featuredProducts,
    CACHE_TAGS.product(slug),
  ];

  // Invalidate the old route's product cache
  // when the product slug changes.
  if (previousSlug && previousSlug !== slug) {
    tags.push(
      CACHE_TAGS.product(previousSlug)
    );
  }

  invalidateTags(tags, mode);
}

/**
 * Invalidate a category and dependent product data.
 */
export function invalidateCategory({
  slug,
  previousSlug,
  mode = "immediate",
}: CategoryInvalidationOptions): void {
  const tags: string[] = [
    CACHE_TAGS.categories,
    CACHE_TAGS.category(slug),
    CACHE_TAGS.collection(slug),

    // Product responses contain category data.
    CACHE_TAGS.products,
    CACHE_TAGS.featuredProducts,

    // Individual products belonging to this category.
    CACHE_TAGS.categoryProducts(slug),
  ];

  if (previousSlug && previousSlug !== slug) {
    tags.push(
      CACHE_TAGS.category(previousSlug),
      CACHE_TAGS.collection(previousSlug),
      CACHE_TAGS.categoryProducts(previousSlug)
    );
  }

  invalidateTags(tags, mode);
}

/**
 * Invalidate every individual product detail entry.
 */
export function invalidateAllProductDetails(
  mode: CacheInvalidationMode = "immediate"
): void {
  invalidateTags(
    [CACHE_TAGS.productDetails],
    mode
  );
}

/**
 * Invalidate all currently implemented public
 * storefront data caches.
 *
 * Intended for controlled administrative operations.
 */
export function invalidateStorefront(
  mode: CacheInvalidationMode = "immediate"
): void {
  invalidateTags(
    [
      CACHE_TAGS.categories,
      CACHE_TAGS.products,
      CACHE_TAGS.featuredProducts,
      CACHE_TAGS.productDetails,
    ],
    mode
  );
}
