
import { StorefrontLayout } from "@/components/templates/storefront-layout";
import { NotFoundView } from "@/components/feedback/not-found-view";

export default function NotFound() {
  return (
    <StorefrontLayout>
      <main className="min-h-screen bg-surface pt-28">
        <NotFoundView />
      </main>
    </StorefrontLayout>
  );
}
