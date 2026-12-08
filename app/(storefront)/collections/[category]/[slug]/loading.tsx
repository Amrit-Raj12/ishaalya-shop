
import {
  ProductDetailsSkeleton,
} from "@/app/(storefront)/products/[slug]/_components/product-details-skeleton";

export default function CollectionProductLoading() {
  return (
    <main className="min-h-screen pt-[6.5rem] sm:pt-[7.5rem]">
      <ProductDetailsSkeleton />
    </main>
  );
}
