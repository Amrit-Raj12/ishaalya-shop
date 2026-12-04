
export function CatalogSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product catalog"
      aria-busy="true"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="space-y-4 motion-safe:animate-pulse"
        >
          <div className="aspect-[3/4] bg-surface-container-high" />

          <div className="h-3 w-24 bg-surface-container-high" />

          <div className="h-5 w-4/5 bg-surface-container-high" />

          <div className="h-3 w-full bg-surface-container-high" />

          <div className="h-5 w-20 bg-surface-container-high" />
        </div>
      ))}

      <span className="sr-only">
        Loading products...
      </span>
    </div>
  );
}
