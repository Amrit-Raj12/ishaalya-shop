
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { ROUTES } from "@/lib/navigation/routes";

import {
  SearchResults,
} from "@/features/search/components/search-results";

import {
  CatalogSkeleton,
} from "@/features/products/components/catalog/catalog-skeleton";

export const metadata: Metadata = {
  title: "Search Our Collection | ISHAALYA",

  description:
    "Discover timeless unstitched creations, elegant fabrics and curated collections at Ishaalya.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-360 px-margin-mobile py-6 lg:px-margin">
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
            Search
          </span>
        </nav>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto max-w-360 px-5 pb-24 md:px-10 lg:px-16">
            <div className="flex flex-col items-center gap-5 py-16 motion-safe:animate-pulse">
              <div className="h-3 w-32 bg-surface-container-high" />

              <div className="h-14 w-full max-w-md bg-surface-container-high" />

              <div className="h-4 w-full max-w-sm bg-surface-container-high" />
            </div>

            <CatalogSkeleton />
          </div>
        }
      >
        <SearchResults />
      </Suspense>
    </main>
  );
}
