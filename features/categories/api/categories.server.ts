
import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { serverApi } from "@/lib/api/server";

import { CACHE_PROFILES } from "@/lib/cache/cache-profiles";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";

import type { Category } from "../types/category.types";

/**
 * Fetch and cache public active categories.
 *
 * The cached result is shared across server requests
 * according to the configured category cache profile.
 */
async function getCachedCategories(): Promise<Category[]> {
  "use cache";

  cacheLife(CACHE_PROFILES.CATEGORIES);

  cacheTag(CACHE_TAGS.categories);

  const categories =
    await serverApi.get<Category[]>("/categories");

  return categories.filter(
    (category) => category.isActive
  );
}

/**
 * Public server-side category API.
 */
export const categoriesServerApi = {
  async getAll(): Promise<Category[]> {
    return getCachedCategories();
  },

  async getBySlug(
    slug: string
  ): Promise<Category | undefined> {
    const categories = await getCachedCategories();

    return categories.find(
      (category) => category.slug === slug
    );
  },
};
