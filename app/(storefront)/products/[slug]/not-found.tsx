
import { NotFoundView } from "@/components/feedback/not-found-view";

export default function ProductNotFound() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      <NotFoundView
        title="This creation is no longer here"
        description="The product you are looking for may have been removed, discontinued, or is currently unavailable. Discover our other timeless creations."
      />
    </main>
  );
}
