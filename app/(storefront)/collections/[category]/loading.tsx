
import {
  CollectionSkeleton,
} from "@/features/collections/components/collection-skeleton";

export default function CollectionLoading() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      <CollectionSkeleton />
    </main>
  );
}
