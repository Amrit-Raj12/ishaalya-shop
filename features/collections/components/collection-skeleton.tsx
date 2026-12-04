
import {
  CatalogSkeleton,
} from "@/features/products/components/catalog/catalog-skeleton";

export function CollectionSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading collection"
      aria-busy="true"
      className="w-full"
    >
      <div className="mx-auto max-w-360 px-margin-mobile py-6 lg:px-margin">
        <div className="h-4 w-56 bg-surface-container-high motion-safe:animate-pulse" />
      </div>

      <div className="mx-auto max-w-360 px-margin-mobile pb-16 lg:px-margin">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6 motion-safe:animate-pulse">
            <div className="h-3 w-32 bg-surface-container-high" />

            <div className="h-16 w-4/5 bg-surface-container-high" />

            <div className="h-4 w-full bg-surface-container-high" />

            <div className="h-4 w-3/4 bg-surface-container-high" />
          </div>

          <div className="aspect-video bg-surface-container-high motion-safe:animate-pulse" />
        </div>
      </div>

      <div className="mx-auto grid max-w-360 gap-10 px-margin-mobile pb-24 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-margin">
        <div className="hidden space-y-6 lg:block">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="h-5 w-full bg-surface-container-high motion-safe:animate-pulse"
            />
          ))}
        </div>

        <CatalogSkeleton />
      </div>
    </div>
  );
}
