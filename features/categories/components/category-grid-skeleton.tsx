
interface CategoryGridSkeletonProps {
  count?: number;
}

export function CategoryGridSkeleton({
  count = 3,
}: CategoryGridSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading categories"
      aria-busy="true"
      className="grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-3"
    >
      <span className="sr-only">
        Loading categories...
      </span>

      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="aspect-[3/4] bg-surface-container-high motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}
