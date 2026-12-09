import { Suspense } from "react";
import type { Metadata } from "next";

import {
  ProductDetails,
} from "@/features/products/components/product-details";

import {
  ProductDetailsSkeleton,
} from "./_components/product-details-skeleton";

import {
  dynamicRoutes,
} from "@/lib/navigation/routes";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function formatProductName(slug: string) {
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

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const productName = formatProductName(slug);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  return {
    title: `${productName} | ISHAALYA`,

    description: `Discover ${productName} at Ishaalya, where heritage meets contemporary elegance.`,

    alternates: {
      canonical: new URL(
        dynamicRoutes.product(slug),
        siteUrl,
      ).toString(),
    },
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
    <main className="storefront-header-offset min-h-screen bg-surface">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductPageContent params={params} />
      </Suspense>
    </main>
  );
}