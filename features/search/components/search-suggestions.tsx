
"use client";

import { ImageIcon } from "lucide-react";

import { Price } from "@/components/atoms/price";

import type {
  ProductCardData,
} from "@/components/molecules/product-card";

interface SearchSuggestionsProps {
  products: ProductCardData[];
  activeIndex: number;
  listId: string;
  onSelect: (product: ProductCardData) => void;
  onActiveIndexChange: (index: number) => void;
}

export function SearchSuggestions({
  products,
  activeIndex,
  listId,
  onSelect,
  onActiveIndexChange,
}: SearchSuggestionsProps) {
  return (
    <section className="space-y-4">
      <h3
        id={`${listId}-label`}
        className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary"
      >
        Matching Creations
      </h3>

      <div
        id={listId}
        role="listbox"
        aria-labelledby={`${listId}-label`}
        className="divide-y divide-secondary/15"
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={activeIndex === index}
            onMouseEnter={() =>
              onActiveIndexChange(index)
            }
            onMouseDown={(event) =>
              event.preventDefault()
            }
            onClick={() => onSelect(product)}
            className={`flex w-full cursor-pointer items-center gap-4 px-2 py-3 text-left transition-colors ${
              activeIndex === index
                ? "bg-surface-container-high"
                : "hover:bg-surface-container-low"
            }`}
          >
            <div className="relative flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden bg-surface-container-high">
              {product.imageUrl ? (
                <div
                  aria-hidden="true"
                  className="h-full w-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${product.imageUrl}")`,
                  }}
                />
              ) : (
                <ImageIcon className="size-5 text-secondary" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="truncate font-serif text-lg text-primary">
                {product.name}
              </h4>

              <p className="mt-1 truncate text-xs text-on-surface-variant">
                {product.categorySlug.replace(/-/g, " ")}
              </p>

              <Price
                amount={product.price}
                originalAmount={product.originalPrice}
                className="mt-2"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
