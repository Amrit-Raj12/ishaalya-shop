
"use client";

import { useQuery } from "@tanstack/react-query";

import { categoriesApi } from "../api/categories.api";
import { categoryKeys } from "../lib/category-query-keys";

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.lists(),

    queryFn: categoriesApi.getAll,

    staleTime: 5 * 60 * 1000,
  });
}
