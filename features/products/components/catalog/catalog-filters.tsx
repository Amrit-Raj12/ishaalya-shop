
"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import type {
  Category,
} from "@/features/categories/types/category.types";

import type {
  ProductSearchParams,
} from "@/lib/navigation/product-search-params";

interface CatalogFiltersProps {
  categories: Category[];
  filters: ProductSearchParams;
  onChange: (
    updates: Partial<ProductSearchParams>,
  ) => void;
  onReset: () => void;
}

export function CatalogFilters({
  categories,
  filters,
  onChange,
  onReset,
}: CatalogFiltersProps) {
  const [minPrice, setMinPrice] = useState(
    filters.minPrice?.toString() ?? "",
  );

  const [maxPrice, setMaxPrice] = useState(
    filters.maxPrice?.toString() ?? "",
  );

  function applyPriceRange() {
    const min = minPrice.trim()
      ? Number(minPrice)
      : undefined;

    const max = maxPrice.trim()
      ? Number(maxPrice)
      : undefined;

    if (
      (min !== undefined &&
        (!Number.isFinite(min) || min < 0)) ||
      (max !== undefined &&
        (!Number.isFinite(max) || max < 0))
    ) {
      return;
    }

    if (
      min !== undefined &&
      max !== undefined &&
      min > max
    ) {
      return;
    }

    onChange({
      minPrice: min,
      maxPrice: max,
    });
  }

  const invalidRange =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice);

  return (
    <aside className="w-full space-y-8">
      {/* Heading */}
      <div className="flex items-center justify-between border-b border-secondary/20 pb-4">
        <h2 className="font-serif text-2xl text-primary">
          Filters
        </h2>

        <button
          type="button"
          onClick={() => {
            setMinPrice("");
            setMaxPrice("");
            onReset();
          }}
          className="flex items-center gap-2 text-xs uppercase tracking-wider text-secondary hover:text-primary"
        >
          <RotateCcw className="size-3" />
          Reset
        </button>
      </div>

      {/* Categories */}
      <fieldset className="space-y-4">
        <legend className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Categories
        </legend>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-on-surface">
          <input
            type="radio"
            name="catalog-category"
            checked={!filters.category}
            onChange={() =>
              onChange({ category: undefined })
            }
            className="size-4 accent-primary"
          />

          All Products
        </label>

        {categories.map((category) => (
          <label
            key={category.id}
            className="flex cursor-pointer items-center gap-3 text-sm text-on-surface"
          >
            <input
              type="radio"
              name="catalog-category"
              checked={
                filters.category === category.slug
              }
              onChange={() =>
                onChange({
                  category: category.slug,
                })
              }
              className="size-4 accent-primary"
            />

            {category.name}
          </label>
        ))}
      </fieldset>

      <div className="h-px bg-secondary/20" />

      {/* Price range */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          applyPriceRange();
        }}
        className="space-y-5"
      >
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Price Range
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-2">
            <span className="text-xs text-on-surface-variant">
              Minimum (₹)
            </span>

            <input
              type="number"
              min={0}
              step="any"
              value={minPrice}
              onChange={(event) =>
                setMinPrice(event.target.value)
              }
              placeholder="0"
              className="w-full border border-secondary/30 bg-surface px-3 py-3 text-sm outline-none focus:border-secondary"
            />
          </label>

          <label className="space-y-2">
            <span className="text-xs text-on-surface-variant">
              Maximum (₹)
            </span>

            <input
              type="number"
              min={0}
              step="any"
              value={maxPrice}
              onChange={(event) =>
                setMaxPrice(event.target.value)
              }
              placeholder="Any"
              className="w-full border border-secondary/30 bg-surface px-3 py-3 text-sm outline-none focus:border-secondary"
            />
          </label>
        </div>

        {invalidRange && (
          <p role="alert" className="text-xs text-red-700">
            Maximum price must be greater than
            or equal to minimum price.
          </p>
        )}

        <button
          type="submit"
          disabled={invalidRange}
          className="w-full bg-primary px-5 py-3 text-xs uppercase tracking-widest text-on-primary transition-colors hover:bg-primary-container disabled:opacity-50"
        >
          Apply Price
        </button>
      </form>

      <div className="h-px bg-secondary/20" />

      {/* Brand promise */}
      <div className="border border-secondary/20 p-5 text-center">
        <span className="text-2xl text-secondary">
          ❖
        </span>

        <h3 className="mt-3 font-serif text-xl text-primary">
          Timeless Elegance
        </h3>

        <p className="mt-2 text-xs leading-6 text-on-surface-variant">
          Thoughtfully curated creations,
          designed to celebrate your individuality.
        </p>
      </div>
    </aside>
  );
}
