
import {
  getSingleParam,
  normalizeText,
  parseNonNegativeNumber,
  parsePositiveInteger,
  type RawSearchParams,
} from "./search-param-utils";

export const PRODUCT_SORT_OPTIONS = [
  "featured",
  "newest",
  "price-asc",
  "price-desc",
  "name-asc",
  "name-desc",
] as const;

export type ProductSort =
  (typeof PRODUCT_SORT_OPTIONS)[number];

export interface ProductSearchParams {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort: ProductSort;
  page: number;
  limit: number;
}

export const DEFAULT_PRODUCT_SEARCH_PARAMS = {
  sort: "featured",
  page: 1,
  limit: 12,
} as const satisfies ProductSearchParams;

function isProductSort(
  value: string | undefined,
): value is ProductSort {
  return PRODUCT_SORT_OPTIONS.some(
    (option) => option === value,
  );
}

export function parseProductSearchParams(
  params: RawSearchParams,
): ProductSearchParams {
  const sort = getSingleParam(params.sort);

  let minPrice = parseNonNegativeNumber(
    getSingleParam(params.minPrice),
  );

  let maxPrice = parseNonNegativeNumber(
    getSingleParam(params.maxPrice),
  );

  // Normalize an inverted price range.
  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice > maxPrice
  ) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  return {
    q: normalizeText(getSingleParam(params.q)),

    category: normalizeText(
      getSingleParam(params.category),
    ),

    minPrice,
    maxPrice,

    sort: isProductSort(sort)
      ? sort
      : DEFAULT_PRODUCT_SEARCH_PARAMS.sort,

    page: parsePositiveInteger(
      getSingleParam(params.page),
      DEFAULT_PRODUCT_SEARCH_PARAMS.page,
    ),

    limit: parsePositiveInteger(
      getSingleParam(params.limit),
      DEFAULT_PRODUCT_SEARCH_PARAMS.limit,
      48,
    ),
  };
}

export function serializeProductSearchParams(
  params: ProductSearchParams,
): URLSearchParams {
  const searchParams = new URLSearchParams();

  if (params.q) {
    searchParams.set("q", params.q);
  }

  if (params.category) {
    searchParams.set("category", params.category);
  }

  if (params.minPrice !== undefined) {
    searchParams.set(
      "minPrice",
      String(params.minPrice),
    );
  }

  if (params.maxPrice !== undefined) {
    searchParams.set(
      "maxPrice",
      String(params.maxPrice),
    );
  }

  if (
    params.sort !==
    DEFAULT_PRODUCT_SEARCH_PARAMS.sort
  ) {
    searchParams.set("sort", params.sort);
  }

  if (
    params.page !==
    DEFAULT_PRODUCT_SEARCH_PARAMS.page
  ) {
    searchParams.set("page", String(params.page));
  }

  if (
    params.limit !==
    DEFAULT_PRODUCT_SEARCH_PARAMS.limit
  ) {
    searchParams.set("limit", String(params.limit));
  }

  return searchParams;
}

export function createProductCatalogUrl(
  pathname: string,
  params: ProductSearchParams,
): string {
  const query =
    serializeProductSearchParams(params).toString();

  return query ? `${pathname}?${query}` : pathname;
}
