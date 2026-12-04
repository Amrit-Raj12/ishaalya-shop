
export function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      aria-busy="true"
      className="mx-auto w-full max-w-360 px-5 pb-20 pt-32 md:px-10 lg:px-16"
    >
      <div className="motion-safe:animate-pulse">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-3">
          <div className="h-3 w-12 bg-surface-container-high" />
          <span className="text-on-surface-variant">/</span>
          <div className="h-3 w-20 bg-surface-container-high" />
          <span className="text-on-surface-variant">/</span>
          <div className="h-3 w-32 bg-surface-container-high" />
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Product gallery */}
          <div className="flex flex-col gap-4">
            <div className="aspect-[3/4] w-full bg-surface-container-high" />

            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[3/4] bg-surface-container-high"
                />
              ))}
            </div>
          </div>

          {/* Product information */}
          <div className="space-y-7">
            <div className="h-3 w-28 bg-surface-container-high" />

            <div className="space-y-3">
              <div className="h-10 w-full bg-surface-container-high" />
              <div className="h-10 w-3/5 bg-surface-container-high" />
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <div className="h-8 w-28 bg-surface-container-high" />
              <div className="h-5 w-20 bg-surface-container-high" />
            </div>

            <div className="h-px w-full bg-surface-container-high" />

            {/* Description */}
            <div className="space-y-3">
              <div className="h-3 w-full bg-surface-container-high" />
              <div className="h-3 w-full bg-surface-container-high" />
              <div className="h-3 w-4/5 bg-surface-container-high" />
            </div>

            {/* Variant options */}
            <div className="space-y-4">
              <div className="h-4 w-24 bg-surface-container-high" />

              <div className="flex gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="size-10 rounded-full bg-surface-container-high"
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <div className="h-4 w-20 bg-surface-container-high" />
              <div className="h-12 w-32 bg-surface-container-high" />
            </div>

            {/* Cart and checkout buttons */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="h-14 bg-surface-container-high" />
              <div className="h-14 bg-surface-container-high" />
            </div>

            {/* Product information accordion */}
            <div className="space-y-4 pt-5">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-14 items-center justify-between border-b border-outline-variant"
                >
                  <div className="h-4 w-36 bg-surface-container-high" />
                  <div className="size-4 bg-surface-container-high" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">
        Product information is loading.
      </span>
    </div>
  );
}
