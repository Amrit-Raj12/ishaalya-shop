
import { Suspense } from "react";

import { FeaturedProducts } from
  "@/features/products/components/featured-products";

import { FeaturedProductsSkeleton } from
  "@/features/products/components/featured-products-skeleton";

export function BestsellerSection() {
  return (
    <section className="w-full bg-surface py-space-3xl">
      <div className="mx-auto max-w-7xl px-margin-mobile lg:px-margin">

        {/* Section heading */}
        <div className="mb-space-sm flex flex-col justify-between md:flex-row md:items-end">
          <div>
            <span className="mb-1 block font-label-sm text-label-sm font-semibold uppercase tracking-[0.24em] text-secondary">
              Connoisseur Choices
            </span>

            <h2 className="font-headline-lg text-headline-lg font-serif font-normal tracking-tight text-primary">
              Most Loved by You
            </h2>

            <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
              Discover the iconic silhouettes our patrons
              can&apos;t stop treasuring.
            </p>
          </div>
        </div>

        {/* Server-rendered featured products */}
        <Suspense
          fallback={
            <>
              <div
                aria-hidden="true"
                className="mb-space-lg flex justify-end"
              >
                <div className="h-3 w-32 bg-surface-container-high motion-safe:animate-pulse" />
              </div>

              <FeaturedProductsSkeleton count={4} />
            </>
          }
        >
          <FeaturedProducts limit={4} />
        </Suspense>

      </div>
    </section>
  );
}
