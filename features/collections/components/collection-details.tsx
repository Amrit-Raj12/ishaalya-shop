
"use client";

import Link from "next/link";
import Image from "next/image";

import { notFound } from "next/navigation";
import { Layers3 } from "lucide-react";

import {
  useCategory,
} from "@/features/categories/hooks/use-category";

import {
  ProductCatalog,
} from "@/features/products/components/catalog/product-catalog";

import {
  CollectionSkeleton,
} from "./collection-skeleton";

import {
  RouteError,
} from "@/components/feedback/route-error";

import { ROUTES } from "@/lib/navigation/routes";

interface CollectionDetailsProps {
  slug: string;
}

export function CollectionDetails({
  slug,
}: CollectionDetailsProps) {
  const {
    data: category,
    isPending,
    isError,
    isNotFound,
    refetch,
  } = useCategory(slug);


// Loading state
if (isPending) {
  return <CollectionSkeleton />;
}

// Missing or invalid category takes priority
// over generic API errors.
if (isNotFound) {
  notFound();
}

// Recoverable API failure.
if (isError && !category) {
  return (
    <RouteError
      title="Unable to unveil this collection"
      description="We couldn't retrieve the collection details. Please try again."
      reset={() => {
        void refetch();
      }}
    />
  );
}

// No available category after a successful lookup.
if (!category) {
  notFound();
}


  return (
    <div className="w-full bg-surface">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-360 px-margin-mobile py-6 lg:px-margin">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-on-surface-variant"
        >
          <Link
            href={ROUTES.HOME}
            className="transition-colors hover:text-primary"
          >
            Home
          </Link>

          <span
            aria-hidden="true"
            className="text-secondary"
          >
            ❖
          </span>

          <Link
            href={ROUTES.COLLECTIONS}
            className="transition-colors hover:text-primary"
          >
            Collections
          </Link>

          <span
            aria-hidden="true"
            className="text-secondary"
          >
            ❖
          </span>

          <span
            aria-current="page"
            className="text-primary"
          >
            {category.name}
          </span>
        </nav>
      </div>

      {/* Collection editorial hero */}
      <section className="mx-auto max-w-360 px-margin-mobile pb-16 pt-4 lg:px-margin">
        <div className="grid items-stretch overflow-hidden border border-secondary/15 bg-surface-container-low md:grid-cols-2">
          {/* Collection information */}
          <div className="flex flex-col justify-center px-8 py-12 md:px-12 lg:px-16 lg:py-20">
            <p className="text-xs uppercase tracking-[0.35em] text-secondary">
              The Ishaalya Collection
            </p>

            <h1 className="mt-6 font-serif text-4xl leading-tight text-primary md:text-5xl xl:text-6xl">
              {category.name}
            </h1>

            <div
              aria-hidden="true"
              className="my-6 flex items-center gap-3"
            >
              <span className="h-px w-16 bg-secondary/40" />

              <span className="text-secondary">
                ❖
              </span>

              <span className="h-px w-16 bg-secondary/40" />
            </div>

            <p className="max-w-lg text-sm leading-8 text-on-surface-variant md:text-base">
              {category.description ||
                "Discover a thoughtfully curated collection that brings together timeless craftsmanship and contemporary elegance."}
            </p>

            <a
              href="#collection-products"
              className="mt-8 inline-flex w-fit border-b border-secondary pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              Explore The Collection
            </a>
          </div>

          {/* Collection image */}
          <div className="relative min-h-72 overflow-hidden bg-surface-container-high md:min-h-100">
            {category.imageUrl ? (
              <Image
                src={category.imageUrl}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <Layers3
                  className="size-16 text-secondary/50"
                  strokeWidth={1}
                />

                <span className="font-serif text-2xl text-primary">
                  {category.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Collection-specific products */}
      <section
        id="collection-products"
        aria-label={`${category.name} products`}
        className="scroll-mt-36"
      >
        <ProductCatalog
          key={category.slug}
          categorySlug={category.slug}
        />
      </section>
    </div>
  );
}
