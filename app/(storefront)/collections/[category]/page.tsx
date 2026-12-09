
import { Suspense } from "react";
import type { Metadata } from "next";

import {
  CollectionDetails,
} from "@/features/collections/components/collection-details";

import {
  CollectionSkeleton,
} from "@/features/collections/components/collection-skeleton";

interface CollectionPageProps {
  params: Promise<{
    category: string;
  }>;
}

function formatCategoryName(slug: string) {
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
}: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;

  const categoryName =
    formatCategoryName(category);

  return {
    title: `${categoryName} Collection | ISHAALYA`,
    description: `Explore the ${categoryName} collection at Ishaalya. Discover timeless craftsmanship and elegant unstitched creations.`,
  };
}

async function CollectionPageContent({
  params,
}: CollectionPageProps) {
  const { category } = await params;

  return (
    <CollectionDetails slug={category} />
  );
}

export default function CollectionPage({
  params,
}: CollectionPageProps) {
  return (
    <main className="storefront-header-offset min-h-screen bg-surface">
      <Suspense fallback={<CollectionSkeleton />}>
        <CollectionPageContent params={params} />
      </Suspense>
    </main>
  );
}
