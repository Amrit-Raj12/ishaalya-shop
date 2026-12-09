
"use client";

import { useCategories } from "./use-categories";

export function useCategory(slug: string) {
  const categoriesQuery = useCategories();

  const category = categoriesQuery.data?.find(
    (item) =>
      item.slug === slug &&
      item.isActive === true,
  );

  return {
    ...categoriesQuery,
    data: category,
    categories: categoriesQuery.data,

    // Only classify a category as missing after
    // the categories request has succeeded.
    isNotFound:
      categoriesQuery.isSuccess && !category,
  };
}
