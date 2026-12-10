
import "server-only";

import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

import { serverApi } from "@/lib/api/server";

import { CACHE_PROFILES } from "@/lib/cache/cache-profiles";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";

import type { Product } from "../types/product.types";

/**
 * Persistent cache for the public product catalogue.
 */
async function getCachedProducts(): Promise<Product[]> {
  "use cache";

  cacheLife(CACHE_PROFILES.PRODUCT_CATALOGUE);

  cacheTag(
    CACHE_TAGS.products,
    CACHE_TAGS.featuredProducts
  );

  return serverApi.get<Product[]>("/products");
}

/**
 * Persistent cache for individual product details.
 *
 * Each product is associated with:
 *
 * 1. Its individual product tag.
 * 2. The shared product details tag.
 * 3. Its category dependency tag.
 */
async function getCachedProductBySlug(
  slug: string
): Promise<Product> {
  "use cache";

  cacheLife(CACHE_PROFILES.PRODUCT_DETAILS);

  cacheTag(
    CACHE_TAGS.product(slug),
    CACHE_TAGS.productDetails
  );

  const product = await serverApi.get<Product>(
    `/products/${encodeURIComponent(slug)}`
  );

  // Register the category dependency after fetching.
  if (product?.category?.slug) {
    cacheTag(
      CACHE_TAGS.categoryProducts(
        product.category.slug
      )
    );
  }

  return product;
}

/**
 * Request-level memoization shared by product
 * details and metadata generation.
 */
const getProductBySlug = cache(
  async (slug: string): Promise<Product> => {
    return getCachedProductBySlug(slug);
  }
);

/**
 * Public server-side product API.
 */
export const productsServerApi = {
  async getAll(): Promise<Product[]> {
    return getCachedProducts();
  },

  getBySlug: getProductBySlug,
};
