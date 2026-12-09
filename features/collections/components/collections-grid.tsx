
import "server-only";

import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { ArrowUpRight, Layers3 } from "lucide-react";

import { categoriesServerApi } from
  "@/features/categories/api/categories.server";

import type { Category } from
  "@/features/categories/types/category.types";

import { dynamicRoutes } from "@/lib/navigation/routes";

import { SectionError } from
  "@/components/feedback/section-error";

  import { ApiError } from "@/lib/api/api-error";

export async function CollectionsGrid() {
  await connection();


let categories: Category[];

try {
  categories = await categoriesServerApi.getAll();
} catch (error) {
  // Unexpected exceptions must reach the route boundary.
  if (!(error instanceof ApiError)) {
    throw error;
  }

  // Configuration errors require developer intervention.
  if (error.code === "CONFIGURATION_ERROR") {
    throw error;
  }

  // Handle expected API failures locally.
  console.error(
    "[CollectionsGrid] Failed to load collections:",
    {
      code: error.code,
      status: error.status,
      endpoint: error.endpoint,
    }
  );

  return (
    <SectionError
      title="Unable to unveil our collections"
      description="Our collections are momentarily unavailable. Please try again."
    />
  );
}


  if (categories.length === 0) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
        <Layers3
          aria-hidden="true"
          className="size-14 text-secondary"
          strokeWidth={1}
        />

        <h2 className="mt-6 font-serif text-3xl text-primary">
          Collections Coming Soon
        </h2>

        <p className="mt-4 text-sm text-on-surface-variant">
          We are preparing something beautiful for you.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={dynamicRoutes.collection(category.slug)}
          className="group block"
        >
          {/* Collection image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-high">
            {category.imageUrl ? (
              <Image
                src={category.imageUrl}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <Layers3
                  aria-hidden="true"
                  className="size-14 text-secondary/50"
                  strokeWidth={1}
                />

                <span className="font-serif text-xl text-primary">
                  {category.name}
                </span>
              </div>
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

            {/* Collection label */}
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-white/80">
                The Collection
              </p>

              <h2 className="font-serif text-3xl text-white">
                {category.name}
              </h2>
            </div>

            {/* Navigation icon */}
            <div className="absolute right-5 top-5 flex size-11 items-center justify-center border border-white/50 bg-white/10 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-primary">
              <ArrowUpRight
                aria-hidden="true"
                className="size-5"
              />
            </div>
          </div>

          {/* Collection information */}
          <div className="space-y-3 pt-5">
            <p className="line-clamp-2 min-h-12 text-sm leading-6 text-on-surface-variant">
              {category.description ||
                "Discover timeless elegance and thoughtfully curated craftsmanship."}
            </p>

            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Explore Collection

              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>

            <div className="h-px w-full bg-secondary/20" />
          </div>
        </Link>
      ))}
    </div>
  );
}
