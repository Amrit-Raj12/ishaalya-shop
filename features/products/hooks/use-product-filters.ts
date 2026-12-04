
"use client";

import { useCallback, useMemo } from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  createProductCatalogUrl,
  DEFAULT_PRODUCT_SEARCH_PARAMS,
  parseProductSearchParams,
  type ProductSearchParams,
} from "@/lib/navigation/product-search-params";

import {
  toRawSearchParams,
} from "@/lib/navigation/search-param-utils";

type NavigationMode =
  | "push"
  | "replace"
  | "shallow-push"
  | "shallow-replace";

interface UpdateFilterOptions {
  mode?: NavigationMode;
  resetPage?: boolean;
}

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();

  const filters = useMemo(() => {
    return parseProductSearchParams(
      toRawSearchParams(
        new URLSearchParams(queryString),
      ),
    );
  }, [queryString]);

  const navigate = useCallback(
    (
      nextFilters: ProductSearchParams,
      mode: NavigationMode,
    ) => {
      const url = createProductCatalogUrl(
        pathname,
        nextFilters,
      );

      switch (mode) {
        case "push":
          router.push(url, { scroll: false });
          break;

        case "replace":
          router.replace(url, { scroll: false });
          break;

        case "shallow-push":
          window.history.pushState(null, "", url);
          break;

        case "shallow-replace":
          window.history.replaceState(null, "", url);
          break;
      }
    },
    [pathname, router],
  );

  const updateFilters = useCallback(
    (
      updates: Partial<ProductSearchParams>,
      options: UpdateFilterOptions = {},
    ) => {
      const {
        mode = "shallow-push",
        resetPage = true,
      } = options;

      // Read the latest browser URL to avoid using
      // stale filters during consecutive updates.
      const currentFilters =
        parseProductSearchParams(
          toRawSearchParams(
            new URLSearchParams(
              window.location.search,
            ),
          ),
        );

      const nextFilters = {
        ...currentFilters,
        ...updates,
        page: resetPage
          ? 1
          : updates.page ?? currentFilters.page,
      };

      navigate(nextFilters, mode);
    },
    [navigate],
  );

  const setPage = useCallback(
    (page: number) => {
      updateFilters(
        { page },
        {
          resetPage: false,
          mode: "shallow-push",
        },
      );
    },
    [updateFilters],
  );

  const resetFilters = useCallback(() => {
    navigate(
      { ...DEFAULT_PRODUCT_SEARCH_PARAMS },
      "shallow-push",
    );
  }, [navigate]);

  return {
    filters,
    updateFilters,
    setPage,
    resetFilters,
  };
}
