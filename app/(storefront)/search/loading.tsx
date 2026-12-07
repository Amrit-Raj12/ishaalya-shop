
import {
  CatalogSkeleton,
} from "@/features/products/components/catalog/catalog-skeleton";

export default function SearchLoading() {
  return (
    <main
      role="status"
      aria-label="Loading search results"
      aria-busy="true"
      className="min-h-screen bg-surface pt-28"
    >
      <div className="mx-auto max-w-360 px-5 pb-24 md:px-10 lg:px-16">
        <div className="flex flex-col items-center gap-5 py-16 motion-safe:animate-pulse">
          <div className="h-3 w-40 bg-surface-container-high" />

          <div className="h-14 w-full max-w-md bg-surface-container-high" />

          <div className="h-4 w-full max-w-lg bg-surface-container-high" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)]">
          <div className="hidden space-y-6 lg:block">
            {Array.from({ length: 7 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="h-5 w-full bg-surface-container-high motion-safe:animate-pulse"
                />
              ),
            )}
          </div>

          <CatalogSkeleton />
        </div>
      </div>
    </main>
  );
}
