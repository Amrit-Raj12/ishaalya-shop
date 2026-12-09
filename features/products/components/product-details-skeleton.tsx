
export function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      aria-busy="true"
      className="w-full bg-surface"
    >
      <span className="sr-only">
        Product information is loading.
      </span>

      {/* Breadcrumb skeleton */}
      <section
        aria-hidden="true"
        className="w-full border-b border-secondary/15 bg-surface-container-low/60 py-space-sm"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-margin-mobile motion-safe:animate-pulse lg:px-margin">
          <div className="h-3 w-12 bg-surface-container-high" />

          <span className="text-secondary/50">❖</span>

          <div className="h-3 w-20 bg-surface-container-high" />

          <span className="text-secondary/50">❖</span>

          <div className="h-3 w-24 bg-surface-container-high" />

          <span className="text-secondary/50">❖</span>

          <div className="h-3 w-32 bg-surface-container-high" />
        </div>
      </section>

      {/* Main product stage */}
      <section
        aria-hidden="true"
        className="mx-auto w-full max-w-7xl px-margin-mobile py-space-xl lg:px-margin lg:py-space-2xl"
      >
        <div className="grid grid-cols-1 items-start gap-y-space-xl lg:grid-cols-12 lg:gap-x-space-2xl motion-safe:animate-pulse">

          {/* Gallery skeleton */}
          <div className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-1 gap-space-md md:grid-cols-12">

              {/* Thumbnail strip */}
              <div className="order-2 flex gap-space-sm overflow-hidden md:order-1 md:col-span-2 md:flex-col">
                {Array.from({ length: 4 }).map(
                  (_, index) => (
                    <div
                      key={index}
                      className="h-20 w-16 shrink-0 rounded bg-surface-container-high md:h-24 md:w-full"
                    />
                  )
                )}
              </div>

              {/* Main product image */}
              <div className="order-1 aspect-[3/4] rounded-lg bg-surface-container-high md:order-2 md:col-span-10" />
            </div>
          </div>

          {/* Product information skeleton */}
          <div className="min-w-0 space-y-5 lg:col-span-5">

            {/* Atelier label */}
            <div className="h-3 w-32 bg-surface-container-high" />

            {/* Product title */}
            <div className="space-y-3">
              <div className="h-10 w-full bg-surface-container-high" />
              <div className="h-10 w-3/4 bg-surface-container-high" />
            </div>

            {/* Product price */}
            <div className="flex items-center gap-4">
              <div className="h-8 w-28 bg-surface-container-high" />
              <div className="h-5 w-20 bg-surface-container-high" />
            </div>

            <div className="h-px w-full bg-secondary/20" />

            {/* Description */}
            <div className="space-y-3">
              <div className="h-3 w-full bg-surface-container-high" />
              <div className="h-3 w-full bg-surface-container-high" />
              <div className="h-3 w-4/5 bg-surface-container-high" />
            </div>

            {/* Variant options */}
            <div className="space-y-3">
              <div className="h-4 w-28 bg-surface-container-high" />

              <div className="flex gap-3">
                {Array.from({ length: 4 }).map(
                  (_, index) => (
                    <div
                      key={index}
                      className="size-10 rounded-full bg-surface-container-high"
                    />
                  )
                )}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <div className="h-4 w-20 bg-surface-container-high" />
              <div className="h-12 w-32 bg-surface-container-high" />
            </div>

            {/* Purchase actions */}
            <div className="space-y-3">
              <div className="h-12 w-full bg-surface-container-high" />
              <div className="h-12 w-full bg-surface-container-high" />
            </div>

            {/* Delivery checker */}
            <div className="h-20 w-full bg-surface-container-high" />

            {/* Product information accordions */}
            <div className="space-y-3">
              {Array.from({ length: 3 }).map(
                (_, index) => (
                  <div
                    key={index}
                    className="h-12 w-full bg-surface-container-high"
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Decorative divider */}
      <div
        aria-hidden="true"
        className="mx-auto my-space-lg flex w-full max-w-7xl items-center justify-center px-margin-mobile lg:px-margin"
      >
        <div className="relative flex h-px w-full items-center justify-center bg-secondary/20">
          <span className="bg-surface px-4 font-serif text-base text-secondary">
            ❖ ⊰ ❦ ⊱ ❖
          </span>
        </div>
      </div>
    </div>
  );
}
