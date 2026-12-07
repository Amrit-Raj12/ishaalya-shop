
import {
  ProductDetailsSkeleton,
} from "@/app/(storefront)/products/[slug]/_components/product-details-skeleton";

export default function CollectionProductLoading() {
  return (
    <main className="min-h-screen bg-surface">
      <ProductDetailsSkeleton />
    </main>
  );
}
