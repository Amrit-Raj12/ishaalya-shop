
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
} from "@/app/(storefront)/products/[slug]/_components/product-details-skeleton";

interface CollectionProductPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

// Generate metadata using actual backend product data.
export async function generateMetadata({
  params,
}: CollectionProductPageProps): Promise<Metadata> {
  const { category, slug } = await params;

  return generateProductMetadata({
    slug,
    categorySlug: category,
  });
}

// Resolve asynchronous route parameters.
async function CollectionProductPageContent({
  params,
}: CollectionProductPageProps) {
  const { category, slug } = await params;

  return (
    <ProductDetails
      slug={slug}
      categorySlug={category}
    />
  );
}

// Page entry point.
export default function CollectionProductPage({
  params,
}: CollectionProductPageProps) {
  return (
    <main className="storefront-header-offset min-h-screen bg-surface">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <CollectionProductPageContent
          params={params}
        />
      </Suspense>
    </main>
  );
}
