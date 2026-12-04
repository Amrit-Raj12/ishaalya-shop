
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { ROUTES } from "@/lib/navigation/routes";

import {
  ProductCatalog,
} from "@/features/products/components/catalog/product-catalog";

import {
  CatalogSkeleton,
} from "@/features/products/components/catalog/catalog-skeleton";

export const metadata: Metadata = {
  title: "Shop All Products | ISHAALYA",
  description:
    "Discover Ishaalya's curated collection of timeless unstitched creations and elegant craftsmanship.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-360 px-5 py-6 md:px-10 lg:px-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3 text-xs uppercase tracking-widest text-on-surface-variant"
        >
          <Link
            href={ROUTES.HOME}
            className="hover:text-primary"
          >
            Home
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
            Shop
          </span>
        </nav>
      </div>

      {/* Catalog introduction */}
      <section className="px-6 pb-12 pt-8 text-center md:pb-16 md:pt-12">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">
          The Unstitched Atelier
        </p>

        <h1 className="mt-5 font-serif text-4xl text-primary md:text-6xl">
          The Timeless Collection
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-on-surface-variant md:text-base">
          Discover thoughtfully curated creations,
          where heritage meets contemporary elegance
          and every detail tells a story.
        </p>

        <div
          aria-hidden="true"
          className="mt-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-20 bg-secondary/40" />
          <span className="text-secondary">❖</span>
          <span className="h-px w-20 bg-secondary/40" />
        </div>
      </section>

      {/* Product catalog */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-360 px-5 pb-24 md:px-10 lg:px-16">
            <CatalogSkeleton />
          </div>
        }
      >
        <ProductCatalog />
      </Suspense>
    </main>
  );
}
