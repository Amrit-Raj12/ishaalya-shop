
import type { Product } from "../types/product.types";

import type {
  ProductSearchParams,
} from "@/lib/navigation/product-search-params";

export function filterProducts(
  products: Product[],
  filters: ProductSearchParams,
): Product[] {
  const query = filters.q?.trim().toLowerCase();

  return products.filter((product) => {
    if (product.status !== "ACTIVE") {
      return false;
    }

    if (
      filters.category &&
      product.category.slug !== filters.category
    ) {
      return false;
    }

    const price = Number(product.basePrice);

    if (!Number.isFinite(price)) {
      return false;
    }

    if (
      filters.minPrice !== undefined &&
      price < filters.minPrice
    ) {
      return false;
    }

    if (
      filters.maxPrice !== undefined &&
      price > filters.maxPrice
    ) {
      return false;
    }

    if (query) {
      const searchableText = [
        product.name,
        product.slug,
        product.brand,
        product.description?.replace(/<[^>]*>/g, " "),
        product.includes,
        product.category.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const words = query.split(/\s+/);

      if (
        !words.every((word) =>
          searchableText.includes(word),
        )
      ) {
        return false;
      }
    }

    return true;
  });
}

export function sortProducts(
  products: Product[],
  sort: ProductSearchParams["sort"],
): Product[] {
  const sorted = [...products];

  switch (sort) {
    case "price-asc":
      return sorted.sort(
        (a, b) =>
          Number(a.basePrice) - Number(b.basePrice),
      );

    case "price-desc":
      return sorted.sort(
        (a, b) =>
          Number(b.basePrice) - Number(a.basePrice),
      );

    case "name-asc":
      return sorted.sort((a, b) =>
        a.name.localeCompare(b.name),
      );

    case "name-desc":
      return sorted.sort((a, b) =>
        b.name.localeCompare(a.name),
      );

    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime(),
      );

    case "featured":
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.isFeatured) -
            Number(a.isFeatured) ||
          new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime(),
      );
  }
}

export function paginateProducts(
  products: Product[],
  page: number,
  limit: number,
) {
  const total = products.length;

  const totalPages = Math.max(
    1,
    Math.ceil(total / limit),
  );

  const currentPage = Math.min(
    Math.max(1, page),
    totalPages,
  );

  const startIndex = (currentPage - 1) * limit;

  return {
    products: products.slice(
      startIndex,
      startIndex + limit,
    ),
    total,
    totalPages,
    currentPage,
    limit,
    start: total === 0 ? 0 : startIndex + 1,
    end: Math.min(startIndex + limit, total),
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
  };
}

export function createProductCatalog(
  products: Product[],
  filters: ProductSearchParams,
) {
  const filtered = filterProducts(
    products,
    filters,
  );

  const sorted = sortProducts(
    filtered,
    filters.sort,
  );

  return paginateProducts(
    sorted,
    filters.page,
    filters.limit,
  );
}
