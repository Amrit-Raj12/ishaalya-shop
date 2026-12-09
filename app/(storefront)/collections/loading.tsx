
import { CollectionsGridSkeleton } from
  "@/features/collections/components/collections-grid-skeleton";

export default function CollectionsLoading() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      <div className="mx-auto max-w-360 px-margin-mobile pb-24 lg:px-margin">
        {/* Editorial introduction skeleton */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center gap-5 py-20 motion-safe:animate-pulse"
        >
          <div className="h-3 w-40 bg-surface-container-high" />

          <div className="h-16 w-full max-w-md bg-surface-container-high" />

          <div className="h-4 w-full max-w-lg bg-surface-container-high" />

          <div className="h-4 w-full max-w-sm bg-surface-container-high" />
        </div>

        {/* Shared collection grid skeleton */}
        <CollectionsGridSkeleton count={6} />
      </div>
    </main>
  );
}
