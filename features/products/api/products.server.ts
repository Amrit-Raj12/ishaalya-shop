
import "server-only";

import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

import { serverApi } from "@/lib/api/server";

import { CACHE_PROFILES } from "@/lib/cache/cache-profiles";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";

import type { Product } from "../types/product.types";

/**
 * Fetch and cache the public product catalogue.
 *
 * The cached result can be reused across server requests
 * according to the product catalogue cache profile.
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
 * Request-level memoization for individual products.
 *
 * Persistent product details caching will be
 * implemented during Phase 4.5.4.
 */
const getProductBySlug = cache(
  async (slug: string): Promise<Product> => {
    return serverApi.get<Product>(
      `/products/${encodeURIComponent(slug)}`
    );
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
