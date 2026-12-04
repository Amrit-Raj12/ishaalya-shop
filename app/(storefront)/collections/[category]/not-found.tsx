
import {
  NotFoundView,
} from "@/components/feedback/not-found-view";

export default function CollectionNotFound() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      <NotFoundView
        title="A collection lost in time"
        description="The collection you are looking for is no longer available or may have been moved. Discover more timeless creations from our atelier."
      />
    </main>
  );
}
