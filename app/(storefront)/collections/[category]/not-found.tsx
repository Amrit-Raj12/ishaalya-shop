
import { NotFoundView } from "@/components/feedback/not-found-view";

export default function CollectionNotFound() {
  return (
    <main className="storefront-header-offset min-h-screen bg-surface">
      <NotFoundView
        title="A collection lost in time"
        description="The collection you are looking for may have moved or is no longer available. Discover our other timeless collections."
      />
    </main>
  );
}
