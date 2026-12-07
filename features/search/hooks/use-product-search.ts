
"use client";

import { useMemo } from "react";

import { useDebounce } from "@/hooks/use-debounce";

import { useProducts } from "@/features/products/hooks/use-products";

import {
  filterProducts,
  sortProducts,
} from "@/features/products/lib/product-catalog.utils";

import {
  mapProductToCard,
} from "@/features/products/lib/product.mapper";

import {
  DEFAULT_PRODUCT_SEARCH_PARAMS,
} from "@/lib/navigation/product-search-params";

export function useProductSearch(
  query: string,
  limit = 5,
) {
  const normalizedQuery = query.trim().slice(0, 150);

  const debouncedQuery = useDebounce(
    normalizedQuery,
    300,
  );

  const productsQuery = useProducts();

  const results = useMemo(() => {
    if (debouncedQuery.length < 2) {
      return [];
    }

    const filtered = filterProducts(
      productsQuery.data ?? [],
      {
        ...DEFAULT_PRODUCT_SEARCH_PARAMS,
        q: debouncedQuery,
      },
    );

    const sorted = sortProducts(
      filtered,
      "featured",
    );

    return sorted.map(mapProductToCard);
  }, [productsQuery.data, debouncedQuery]);

  const isDebouncing =
    normalizedQuery !== debouncedQuery;

  return {
    suggestions: results.slice(0, limit),
    total: results.length,
    query: debouncedQuery,

    isDebouncing,

    isSearching:
      normalizedQuery.length >= 2 &&
      (isDebouncing || productsQuery.isPending),

    isError:
      productsQuery.isError &&
      !productsQuery.data,

    refetch: productsQuery.refetch,
  };
}
