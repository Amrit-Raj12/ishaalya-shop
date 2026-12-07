
import {
  NotFoundView,
} from "@/components/feedback/not-found-view";

export default function CollectionProductNotFound() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      <NotFoundView
        title="A creation lost in time"
        description="This creation could not be found within the selected collection. Explore our other timeless creations."
      />
    </main>
  );
}