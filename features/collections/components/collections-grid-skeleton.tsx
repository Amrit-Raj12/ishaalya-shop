
interface CollectionsGridSkeletonProps {
  count?: number;
}

export function CollectionsGridSkeleton({
  count = 6,
}: CollectionsGridSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading collections"
      aria-busy="true"
      className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      <span className="sr-only">
        Loading collections...
      </span>

      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="motion-safe:animate-pulse"
        >
          {/* Collection image */}
          <div className="aspect-[3/4] bg-surface-container-high" />

          {/* Collection information */}
          <div className="space-y-3 pt-5">
            <div className="flex min-h-12 flex-col gap-2">
              <div className="h-4 w-full bg-surface-container-high" />

              <div className="h-4 w-3/4 bg-surface-container-high" />
            </div>

            <div className="h-4 w-40 bg-surface-container-high" />

            <div className="h-px w-full bg-secondary/20" />
          </div>
        </div>
      ))}
    </div>
  );
}
