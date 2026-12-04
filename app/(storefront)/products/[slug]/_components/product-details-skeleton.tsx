
export function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      aria-busy="true"
      className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div className="aspect-[3/4] animate-pulse bg-surface-container-high" />

      <div className="space-y-6">
        <div className="h-4 w-24 animate-pulse bg-surface-container-high" />

        <div className="h-12 w-3/4 animate-pulse bg-surface-container-high" />

        <div className="h-8 w-36 animate-pulse bg-surface-container-high" />

        <div className="h-24 w-full animate-pulse bg-surface-container-high" />
      </div>
    </div>
  );
}
