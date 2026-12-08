
"use client";

import { useQuery } from "@tanstack/react-query";

import { productsApi } from "../api/products.api";
import { productKeys } from "../lib/product-query-keys";

export function useProducts() {
  return useQuery({
    queryKey: productKeys.lists(),
    queryFn: productsApi.getAll,
    staleTime: 60_000,
  });
}
