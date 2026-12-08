
import { Suspense } from "react";
import type { Metadata } from "next";

import {
  ProductDetails,
} from "@/features/products/components/product-details";

import {
  ProductDetailsSkeleton,
} from "@/app/(storefront)/products/[slug]/_components/product-details-skeleton";

import {
  dynamicRoutes,
} from "@/lib/navigation/routes";

interface CollectionProductPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

function formatSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1),
    )
    .join(" ");
}

// Dynamic metadata
export async function generateMetadata({
  params,
}: CollectionProductPageProps): Promise<Metadata> {
  const { category, slug } = await params;

  const productName = formatSlug(slug);
  const categoryName = formatSlug(category);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  return {
    title: `${productName} | ISHAALYA`,

    description: `Discover ${productName} from our ${categoryName} collection at Ishaalya.`,

    alternates: {
      canonical: new URL(
        dynamicRoutes.product(slug),
        siteUrl,
      ).toString(),
    },
  };
}

// Resolve asynchronous route parameters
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

// Page entry point
export default function CollectionProductPage({
  params,
}: CollectionProductPageProps) {
  return (
    <main className="min-h-screen pt-[6.5rem] sm:pt-[7.5rem]">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <CollectionProductPageContent
          params={params}
        />
      </Suspense>
    </main>
  );
}
