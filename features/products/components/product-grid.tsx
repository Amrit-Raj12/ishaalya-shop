
import {
  ProductCard,
  type ProductCardData,
} from "@/components/molecules/product-card";

import { dynamicRoutes } from "@/lib/navigation/routes";

type ProductGridProps = {
  products: ProductCardData[];
  variant?: "default" | "catalog";
  categorySlug?: string;
};

export function ProductGrid({
  products,
  variant = "default",
  categorySlug,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-on-surface-variant">
        No products available.
      </p>
    );
  }

  const gridClassName =
    variant === "catalog"
      ? "grid grid-cols-1 gap-space-lg sm:grid-cols-2 xl:grid-cols-3"
      : "grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={gridClassName}>
      {products.map((product) => {
        const href =
          categorySlug &&
          product.categorySlug === categorySlug
            ? dynamicRoutes.collectionProduct(
                categorySlug,
                product.slug,
              )
            : dynamicRoutes.product(product.slug);

        return (
          <ProductCard
            key={product.id}
            product={product}
            href={href}
          />
        );
      })}
    </div>
  );
}
