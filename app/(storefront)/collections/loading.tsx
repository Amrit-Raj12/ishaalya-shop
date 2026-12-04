
export default function CollectionsLoading() {
  return (
    <main
      role="status"
      aria-label="Loading collections"
      aria-busy="true"
      className="min-h-screen bg-surface pt-28"
    >
      <div className="mx-auto max-w-360 px-margin-mobile pb-24 lg:px-margin">
        <div className="flex flex-col items-center gap-5 py-20 motion-safe:animate-pulse">
          <div className="h-3 w-40 bg-surface-container-high" />

          <div className="h-16 w-full max-w-md bg-surface-container-high" />

          <div className="h-4 w-full max-w-lg bg-surface-container-high" />

          <div className="h-4 w-full max-w-sm bg-surface-container-high" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="space-y-4 motion-safe:animate-pulse"
            >
              <div className="aspect-[3/4] bg-surface-container-high" />

              <div className="h-6 w-3/4 bg-surface-container-high" />

              <div className="h-4 w-full bg-surface-container-high" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
