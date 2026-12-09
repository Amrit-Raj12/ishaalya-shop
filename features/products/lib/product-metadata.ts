
import "server-only";

import type { Metadata } from "next";
import { connection } from "next/server";

import { productsServerApi } from "../api/products.server";

import type {
  Product,
  ProductImage,
} from "../types/product.types";

import { ApiError } from "@/lib/api/api-error";
import { dynamicRoutes } from "@/lib/navigation/routes";

interface ProductMetadataOptions {
  slug: string;
  categorySlug?: string;
}

const BRAND_NAME = "ISHAALYA";
const MAX_DESCRIPTION_LENGTH = 160;

function getProductDescription(
  product: Product
): string {
  const description = product.description
    ?.replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const fallback =
    `Discover ${product.name} from the ` +
    `${product.category.name} collection at ISHAALYA, ` +
    `where heritage meets contemporary elegance.`;

  const text = description || fallback;

  if (text.length <= MAX_DESCRIPTION_LENGTH) {
    return text;
  }

  const truncated = text.slice(
    0,
    MAX_DESCRIPTION_LENGTH - 3
  );

  const lastSpace = truncated.lastIndexOf(" ");

  return `${
    lastSpace > 0
      ? truncated.slice(0, lastSpace)
      : truncated
  }...`;
}

function getProductImage(
  product: Product
): ProductImage | undefined {
  const sortedImages = [...product.images].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  return (
    sortedImages.find((image) => image.isPrimary) ??
    sortedImages[0]
  );
}

function getUnavailableMetadata(
  title: string,
  description: string
): Metadata {
  return {
    title: `${title} | ${BRAND_NAME}`,
    description,

    robots: {
      index: false,
      follow: true,
    },

    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: `${title} | ${BRAND_NAME}`,
      description,
    },

    twitter: {
      card: "summary",
      title: `${title} | ${BRAND_NAME}`,
      description,
    },
  };
}

export async function generateProductMetadata({
  slug,
  categorySlug,
}: ProductMetadataOptions): Promise<Metadata> {
  // Keep metadata request-time with Cache Components.
  await connection();


let product: Product;

try {
  product = await productsServerApi.getBySlug(slug);
} catch (error) {
  // Preserve unexpected programming exceptions.
  if (!(error instanceof ApiError)) {
    throw error;
  }

  // Missing product.
  if (error.isNotFound) {
    return getUnavailableMetadata(
      "Product Not Found",
      "The requested creation could not be found."
    );
  }

  // Invalid server configuration.
  if (error.code === "CONFIGURATION_ERROR") {
    throw error;
  }

  // Expected API failures.
  console.error(
    "[ProductMetadata] Failed to load product:",
    {
      slug,
      categorySlug,
      code: error.code,
      status: error.status,
    }
  );

  // Temporary backend failures must not mark
  // valid products as permanently unavailable.
  return {
    title: `Product Details | ${BRAND_NAME}`,
    description:
      "Explore the curated collections at ISHAALYA.",
  };
}


  if (!product) {
    return getUnavailableMetadata(
      "Product Not Found",
      "The requested creation could not be found."
    );
  }

  if (
    categorySlug &&
    product.category.slug !== categorySlug
  ) {
    return getUnavailableMetadata(
      "Product Not Found",
      "This creation could not be found in the requested collection."
    );
  }

  if (product.status !== "ACTIVE") {
    return getUnavailableMetadata(
      "Product Unavailable",
      "This creation is currently unavailable in our collection."
    );
  }

  const title = `${product.name} | ${BRAND_NAME}`;

  const description = getProductDescription(product);

  const image = getProductImage(product);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  const canonicalUrl = new URL(
    dynamicRoutes.product(product.slug),
    siteUrl
  ).toString();

  const imageUrl = image?.url
    ? new URL(image.url, siteUrl).toString()
    : undefined;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      locale: "en_IN",

      title,
      description,

      url: canonicalUrl,

      ...(imageUrl && {
        images: [
          {
            url: imageUrl,
            alt: image?.altText || product.name,
          },
        ],
      }),
    },

    twitter: {
      card: imageUrl
        ? "summary_large_image"
        : "summary",

      title,
      description,

      ...(imageUrl && {
        images: [imageUrl],
      }),
    },
  };
}
