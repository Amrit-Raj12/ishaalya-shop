
"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import type {
  ProductSort,
} from "@/lib/navigation/product-search-params";

interface CatalogToolbarProps {
  total: number;
  start: number;
  end: number;
  sort: ProductSort;
  query?: string;
  filtersOpen: boolean;
  onSortChange: (sort: ProductSort) => void;
  onSearch: (query: string) => void;
  onToggleFilters: () => void;
}

const sortOptions: {
  label: string;
  value: ProductSort;
}[] = [
  { label: "Featured", value: "featured" },
  { label: "Newest Arrivals", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A–Z", value: "name-asc" },
  { label: "Name: Z–A", value: "name-desc" },
];

export function CatalogToolbar({
  total,
  start,
  end,
  sort,
  query,
  filtersOpen,
  onSortChange,
  onSearch,
  onToggleFilters,
}: CatalogToolbarProps) {
  const [search, setSearch] = useState(
    query ?? "",
  );

  return (
    <div className="space-y-5 border-b border-secondary/20 pb-6">
      {/* Search */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSearch(search.trim());
        }}
        className="flex items-center border border-secondary/30 bg-surface"
      >
        <input
          type="search"
          aria-label="Search products"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Discover your next creation..."
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none"
        />

        <button
          type="submit"
          aria-label="Submit product search"
          className="px-4 py-3 text-primary"
        >
          <Search className="size-5" />
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="catalog-filter-panel"
            onClick={onToggleFilters}
            className="inline-flex items-center gap-2 border border-secondary/30 px-4 py-3 text-xs uppercase tracking-wider text-primary lg:hidden"
          >
            <SlidersHorizontal className="size-4" />
            Filters
          </button>

          <p
            aria-live="polite"
            className="text-sm text-on-surface-variant"
          >
            {total > 0
              ? `Showing ${start}–${end} of ${total} products`
              : "No products found"}
          </p>
        </div>

        <label className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-wider text-on-surface-variant">
            Sort by
          </span>

          <select
            value={sort}
            onChange={(event) =>
              onSortChange(
                event.target.value as ProductSort,
              )
            }
            className="border border-secondary/30 bg-surface px-3 py-3 text-sm text-primary outline-none"
          >
            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
