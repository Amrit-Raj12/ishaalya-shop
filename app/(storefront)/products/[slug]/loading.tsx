
import { ProductDetailsSkeleton } from "./_components/product-details-skeleton";

export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-surface">
      <ProductDetailsSkeleton />
    </main>
  );
}
