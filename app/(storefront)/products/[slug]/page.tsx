
import { Suspense } from "react";
import type { Metadata } from "next";

import {
  ProductDetails,
} from "@/features/products/components/product-details";

import {
  generateProductMetadata,
} from "@/features/products/lib/product-metadata";

import {
  ProductDetailsSkeleton,
} from "./_components/product-details-skeleton";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  return generateProductMetadata({
    slug,
  });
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
    <main className="storefront-header-offset min-h-screen bg-surface">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductPageContent params={params} />
      </Suspense>
    </main>
  );
}
