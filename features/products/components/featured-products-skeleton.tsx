
interface FeaturedProductsSkeletonProps {
  count?: number;
}

export function FeaturedProductsSkeleton({
  count = 4,
}: FeaturedProductsSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading featured products"
      aria-busy="true"
      className="grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-4"
    >
      <span className="sr-only">
        Loading featured products...
      </span>

      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="space-y-3 motion-safe:animate-pulse"
        >
          <div className="aspect-[3/4] bg-surface-container-high" />

          <div className="h-3 w-3/4 bg-surface-container-high" />

          <div className="h-3 w-1/2 bg-surface-container-high" />

          <div className="h-4 w-1/3 bg-surface-container-high" />
        </div>
      ))}
    </div>
  );
}
