
import "server-only";

import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

import { serverApi } from "@/lib/api/server";

import { CACHE_PROFILES } from "@/lib/cache/cache-profiles";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";

import type { Product } from "../types/product.types";

/**
 * Persistent cache for the public product catalogue.
 *
 * Phase 4.5.3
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
 * Persistent cache for an individual product.
 *
 * Each product slug receives its own cache entry.
 *
 * Phase 4.5.4
 */
async function getCachedProductBySlug(
  slug: string
): Promise<Product> {
  "use cache";

  cacheLife(CACHE_PROFILES.PRODUCT_DETAILS);

  cacheTag(CACHE_TAGS.product(slug));

  return serverApi.get<Product>(
    `/products/${encodeURIComponent(slug)}`
  );
}

/**
 * Request-level memoization.
 *
 * Shares the product lookup between metadata generation
 * and product details during server rendering.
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
