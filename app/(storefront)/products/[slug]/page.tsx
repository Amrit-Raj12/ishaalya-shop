
import { Suspense } from "react";
import type { Metadata } from "next";

import { ProductDetails } from "@/features/products/components/product-details";

import { ProductDetailsSkeleton } from "./_components/product-details-skeleton";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const productName = slug.replace(/-/g, " ");

  return {
    title: `${productName} | Ishaalya`,
    description: `Explore ${productName} at Ishaalya.`,
  };
}

async function ProductPageContent({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  return <ProductDetails slug={slug} />;
}

export default function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <main className="min-h-screen bg-surface">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductPageContent params={params} />
      </Suspense>
    </main>
  );
}
