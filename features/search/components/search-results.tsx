
"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

import {
  ROUTES,
  dynamicRoutes,
} from "@/lib/navigation/routes";

import {
  useProductFilters,
} from "@/features/products/hooks/use-product-filters";

import {
  ProductCatalog,
} from "@/features/products/components/catalog/product-catalog";

import { SearchInput } from "./search-input";

export function SearchResults() {
  const { filters } = useProductFilters();

  const query = filters.q ?? "";

  return (
    <div className="w-full">
      {/* Search introduction */}
      <section className="px-5 pb-12 pt-10 text-center md:pb-16 md:pt-14">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">
          Discover Ishaalya
        </p>

        <h1 className="mt-5 font-serif text-4xl text-primary md:text-6xl">
          {query
            ? "Search Results"
            : "Find Your Creation"}
        </h1>

        {query ? (
          <p className="mx-auto mt-5 max-w-xl wrap-break-word text-sm leading-7 text-on-surface-variant md:text-base">
            Exploring our collection for{" "}
            <span className="font-semibold text-primary">
              &ldquo;{query}&rdquo;
            </span>
          </p>
        ) : (
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-on-surface-variant md:text-base">
            Discover timeless craftsmanship,
            elegant fabrics and thoughtfully curated
            unstitched creations.
          </p>
        )}

        <div
          aria-hidden="true"
          className="mt-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-20 bg-secondary/40" />

          <span className="text-secondary">
            ❖
          </span>

          <span className="h-px w-20 bg-secondary/40" />
        </div>
      </section>

      {/* Search results */}
      {query ? (
        <ProductCatalog />
      ) : (
        <EmptySearch />
      )}
    </div>
  );
}

function EmptySearch() {
  const router = useRouter();

  const [query, setQuery] = useState("");

  function submitSearch() {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
      return;
    }

    router.push(
      dynamicRoutes.search(normalizedQuery),
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-5 pb-24">
      <SearchInput
        value={query}
        onChange={setQuery}
        onSubmit={submitSearch}
        placeholder="Search by product, fabric or collection..."
      />

      <div className="mt-16 flex flex-col items-center text-center">
        <Search
          aria-hidden="true"
          className="size-16 text-secondary/60"
          strokeWidth={1}
        />

        <h2 className="mt-6 font-serif text-3xl text-primary">
          Your Next Discovery Awaits
        </h2>

        <p className="mt-4 max-w-md text-sm leading-7 text-on-surface-variant">
          Enter a keyword to explore our collection,
          or browse all creations to find something
          that speaks to your style.
        </p>

        <Link
          href={ROUTES.PRODUCTS}
          className="mt-8 bg-primary px-8 py-4 text-xs uppercase tracking-[0.2em] text-on-primary transition-colors hover:bg-primary-container"
        >
          Explore All Products
        </Link>
      </div>
    </section>
  );
}
