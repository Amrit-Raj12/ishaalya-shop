
import "server-only";

import { serverApi } from "@/lib/api/server";

import type { Category } from "../types/category.types";

export const categoriesServerApi = {
  async getAll(): Promise<Category[]> {
    const categories =
      await serverApi.get<Category[]>("/categories");

    return categories.filter(
      (category) => category.isActive
    );
  },

  async getBySlug(
    slug: string
  ): Promise<Category | undefined> {
    const categories = await this.getAll();

    return categories.find(
      (category) => category.slug === slug
    );
  },
};
