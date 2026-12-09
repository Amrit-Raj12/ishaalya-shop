
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ROUTES } from "@/lib/navigation/routes";

import { CollectionsGrid } from
  "@/features/collections/components/collections-grid";

import { CollectionsGridSkeleton } from
  "@/features/collections/components/collections-grid-skeleton";

export const metadata: Metadata = {
  title: "Our Collections | ISHAALYA",
  description:
    "Explore Ishaalya's curated collections of timeless unstitched creations, heritage textiles and contemporary elegance.",
};

export default function CollectionsPage() {
  return (
    <main className="storefront-header-offset min-h-screen bg-surface">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-margin-mobile py-6 lg:px-margin">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3 text-xs uppercase tracking-widest text-on-surface-variant"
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

          <span
            aria-current="page"
            className="text-primary"
          >
            Collections
          </span>
        </nav>
      </div>

      {/* Editorial introduction */}
      <section className="px-6 pb-16 pt-10 text-center md:pb-20 md:pt-16">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">
          The Unstitched Atelier
        </p>

        <h1 className="mt-6 font-serif text-5xl text-primary md:text-7xl">
          Our Collections
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-on-surface-variant md:text-base">
          An expression of heritage, artistry and
          individuality. Explore thoughtfully curated
          collections that celebrate the beauty of
          timeless craftsmanship.
        </p>

        <div
          aria-hidden="true"
          className="mt-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-24 bg-secondary/40" />

          <span className="text-secondary">
            ❖ ⊰ ❦ ⊱ ❖
          </span>

          <span className="h-px w-24 bg-secondary/40" />
        </div>
      </section>

      {/* Server-rendered collections */}
      <section
        aria-label="Explore collections"
        className="mx-auto max-w-360 px-margin-mobile pb-24 lg:px-margin"
      >
        <Suspense fallback={<CollectionsGridSkeleton />}>
          <CollectionsGrid />
        </Suspense>
      </section>

      {/* Shop all products */}
      <section className="border-y border-secondary/20 bg-surface-container-low px-6 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-secondary">
          Beyond Collections
        </p>

        <h2 className="mt-4 font-serif text-4xl text-primary">
          Find Your Own Expression
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-on-surface-variant">
          Explore our complete selection of creations
          and discover pieces that speak to your
          individual style.
        </p>

        <Link
          href={ROUTES.PRODUCTS}
          className="mt-8 inline-flex items-center justify-center bg-primary px-10 py-4 text-xs uppercase tracking-[0.2em] text-on-primary transition-colors hover:bg-primary-container"
        >
          Shop All Products
        </Link>
      </section>
    </main>
  );
}
