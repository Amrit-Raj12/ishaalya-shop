
"use client";

import { useCategories } from "./use-categories";

export function useCategory(slug: string) {
  const categoriesQuery = useCategories();

  const category = categoriesQuery.data?.find(
    (item) => item.slug === slug,
  );

  return {
    ...categoriesQuery,
    data: category,
    categories: categoriesQuery.data,
    isNotFound:
      categoriesQuery.isSuccess && !category,
  };
}
