"use client"

import { useEffect, useMemo, useState } from "react"

import { PackageSearch } from "lucide-react"

import { useProducts } from "../../hooks/use-products"
import { useProductFilters } from "../../hooks/use-product-filters"

import { useCategories } from "@/features/categories/hooks/use-categories"

import { mapProductToCard } from "../../lib/product.mapper"
import { createProductCatalog } from "../../lib/product-catalog.utils"

import { ProductGrid } from "../product-grid"

import { CatalogFilters } from "./catalog-filters"
import { CatalogToolbar } from "./catalog-toolbar"
import { CatalogPagination } from "./catalog-pagination"
import { CatalogSkeleton } from "./catalog-skeleton"

import { RouteError } from "@/components/feedback/route-error"

interface ProductCatalogProps {
  categorySlug?: string
}

export function ProductCatalog({ categorySlug }: ProductCatalogProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)

  const { filters, updateFilters, setPage, resetFilters } = useProductFilters()

  const productsQuery = useProducts()
  const categoriesQuery = useCategories()

  const effectiveFilters = useMemo(
    () => ({
      ...filters,
      category: categorySlug ?? filters.category,
    }),
    [filters, categorySlug],
  )

  const catalog = useMemo(
    () => createProductCatalog(productsQuery.data ?? [], effectiveFilters),
    [productsQuery.data, effectiveFilters],
  )

  const productCards = useMemo(
    () => catalog.products.map(mapProductToCard),
    [catalog.products],
  )

  // Normalize pagination when the requested page
  // exceeds the available number of pages.
  useEffect(() => {
    if (productsQuery.isSuccess && filters.page !== catalog.currentPage) {
      updateFilters(
        { page: catalog.currentPage },
        {
          resetPage: false,
          mode: "shallow-replace",
        },
      )
    }
  }, [
    productsQuery.isSuccess,
    filters.page,
    catalog.currentPage,
    updateFilters,
  ])

  if (productsQuery.isError && !productsQuery.data) {
    return (
      <RouteError
        title="Unable to unveil our collection"
        description="We couldn't retrieve our products. Please try again in a moment."
        reset={() => {
          void productsQuery.refetch()
        }}
      />
    )
  }

  const filterKey = [filters.minPrice ?? "", filters.maxPrice ?? ""].join(":")

  return (
    <div className="mx-auto w-full max-w-360 px-5 pb-24 md:px-10 lg:px-16">
      <div className="grid items-start gap-10 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Responsive filter panel */}
        <div
          id="catalog-filter-panel"
          className={`${
            filtersOpen ? "block" : "hidden"
          } lg:sticky lg:top-32 lg:block`}
        >
          <CatalogFilters
            key={filterKey}
            categories={categoriesQuery.data ?? []}
            filters={effectiveFilters}
            onChange={updateFilters}
            onReset={resetFilters}
          />

          {categoriesQuery.isPending && (
            <p className="mt-4 text-sm text-on-surface-variant">
              Loading categories...
            </p>
          )}

          {categoriesQuery.isError && (
            <button
              type="button"
              onClick={() => categoriesQuery.refetch()}
              className="mt-4 text-sm text-secondary underline"
            >
              Retry loading categories
            </button>
          )}
        </div>

        {/* Catalog content */}
        <section
          id="catalog-results"
          aria-label="Product results"
          className="min-w-0 space-y-8"
        >
          <CatalogToolbar
            key={filters.q ?? ""}
            total={catalog.total}
            start={catalog.start}
            end={catalog.end}
            sort={filters.sort}
            query={filters.q}
            filtersOpen={filtersOpen}
            onToggleFilters={() => setFiltersOpen((previous) => !previous)}
            onSortChange={(sort) => updateFilters({ sort })}
            onSearch={(query) =>
              updateFilters({
                q: query || undefined,
              })
            }
          />

          {productsQuery.isPending ? (
            <CatalogSkeleton />
          ) : catalog.total === 0 ? (
            <div className="flex min-h-[45vh] flex-col items-center justify-center px-6 text-center">
              <PackageSearch
                className="size-16 text-secondary"
                strokeWidth={1}
              />

              <h2 className="mt-6 font-serif text-3xl text-primary">
                No creations found
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-7 text-on-surface-variant">
                Try adjusting your search or filters to discover more from our
                collection.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-8 bg-primary px-8 py-4 text-xs uppercase tracking-widest text-on-primary"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <ProductGrid products={productCards} variant="catalog" />

              <CatalogPagination
                currentPage={catalog.currentPage}
                totalPages={catalog.totalPages}
                onPageChange={(page) => {
                  setPage(page)

                  document.getElementById("catalog-results")?.scrollIntoView({
                    behavior: "auto",
                    block: "start",
                  })
                }}
              />
            </>
          )}
        </section>
      </div>
    </div>
  )
}
