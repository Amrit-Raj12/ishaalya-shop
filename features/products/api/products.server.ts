
import "server-only";

import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

import { serverApi } from "@/lib/api/server";

import {
  ApiError,
  type ApiErrorCode,
} from "@/lib/api/api-error";

import { CACHE_PROFILES } from "@/lib/cache/cache-profiles";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";

import type { Product } from "../types/product.types";

/**
 * Serializable representation of an expected API error.
 *
 * Custom Error instances should not be relied upon
 * across the persistent cache boundary.
 */
interface SerializedProductApiError {
  message: string;
  status: number;
  code: ApiErrorCode;
  endpoint?: string;
}

/**
 * Discriminated union for cached product lookups.
 */
type ProductLookupResult =
  | {
      success: true;
      product: Product;
    }
  | {
      success: false;
      error: SerializedProductApiError;
    };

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
 * Successful responses use the normal product profile.
 * Expected API failures use a short cache lifetime.
 */
async function getCachedProductBySlug(
  slug: string
): Promise<ProductLookupResult> {
  "use cache";

  cacheTag(
    CACHE_TAGS.product(slug),
    CACHE_TAGS.productDetails
  );

  const endpoint =
    `/products/${encodeURIComponent(slug)}`;

  try {
    const product =
      await serverApi.get<Product>(endpoint);

    // Apply the normal cache profile to successful results.
    cacheLife(CACHE_PROFILES.PRODUCT_DETAILS);

    // Preserve the existing category dependency tag.
    if (product?.category?.slug) {
      cacheTag(
        CACHE_TAGS.categoryProducts(
          product.category.slug
        )
      );
    }

    return {
      success: true,
      product,
    };
  } catch (error) {
    // Unexpected exceptions must not be converted
    // into expected API failures.
    if (!(error instanceof ApiError)) {
      throw error;
    }

    // Do not retain failed API responses for the
    // normal five-minute product cache lifetime.
    cacheLife({
      stale: 0,
      revalidate: 1,
      expire: 2,
    });

    return {
      success: false,
      error: {
        message: error.message,
        status: error.status,
        code: error.code,
        endpoint: error.endpoint ?? endpoint,
      },
    };
  }
}

/**
 * Request-level memoization shared by product
 * details and metadata generation.
 *
 * Reconstruct ApiError outside the persistent
 * cache boundary to preserve its class identity.
 */
const getProductBySlug = cache(
  async (slug: string): Promise<Product> => {
    const result =
      await getCachedProductBySlug(slug);

    if (!result.success) {
      throw new ApiError({
        message: result.error.message,
        status: result.error.status,
        code: result.error.code,
        endpoint: result.error.endpoint,
      });
    }

    return result.product;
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
