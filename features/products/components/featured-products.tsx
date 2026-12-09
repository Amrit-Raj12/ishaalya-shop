
import "server-only";

import { connection } from "next/server";

import { SectionError } from "@/components/feedback/section-error";
import { ApiError } from "@/lib/api/api-error";

import { ProductGrid } from "./product-grid";
import { productsServerApi } from "../api/products.server";
import { mapProductToCard } from "../lib/product.mapper";

import type { Product } from "../types/product.types";

const DEFAULT_FEATURED_LIMIT = 4;

interface FeaturedProductsProps {
  limit?: number;
}

export async function FeaturedProducts({
  limit = DEFAULT_FEATURED_LIMIT,
}: FeaturedProductsProps) {
  await connection();

  let products: Product[];

  try {
    products = await productsServerApi.getAll();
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
      "[FeaturedProducts] Failed to load products:",
      {
        code: error.code,
        status: error.status,
        endpoint: error.endpoint,
      }
    );

    return (
      <SectionError
        title="Unable to load featured products"
        description="We could not retrieve our most loved creations at the moment. Please try again."
      />
    );
  }

  const featuredProducts = products.filter(
    (product) =>
      product.status === "ACTIVE" &&
      product.isFeatured
  );

  const visibleProducts = featuredProducts
    .slice(0, limit)
    .map(mapProductToCard);

  return (
    <>
      <div className="mb-space-lg flex items-center justify-end gap-2">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
          Showing {visibleProducts.length} of{" "}
          {featuredProducts.length} pieces
        </span>
      </div>

      <ProductGrid products={visibleProducts} />
    </>
  );
}
