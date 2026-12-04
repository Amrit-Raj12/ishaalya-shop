
import Image from "next/image";
import Link from "next/link";

import type { Category } from "@/features/categories/types/category.types";
import { dynamicRoutes } from "@/lib/navigation/routes";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({
  category,
}: CategoryCardProps) {
  return (
    <Link
      href={dynamicRoutes.collection(category.slug)}
      aria-label={`Explore ${category.name} collection`}
      className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
    >
      <article className="group relative aspect-[3/4] cursor-pointer overflow-hidden bg-surface-container">
        {/* Category image */}
        {category.imageUrl ? (
          <Image
            src={category.imageUrl}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-surface-container-high">
            <span className="font-serif text-xl text-primary">
              {category.name}
            </span>
          </div>
        )}

        {/* Gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"
        />

        {/* Category information */}
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <h3 className="font-serif text-2xl">
            {category.name}
          </h3>

          {category.description && (
            <p className="mt-2 line-clamp-2 text-sm text-white/80">
              {category.description}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
