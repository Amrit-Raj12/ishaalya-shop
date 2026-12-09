
import "server-only";

import { cache } from "react";
import { serverApi } from "@/lib/api/server";

import type { Product } from "../types/product.types";

const getProductBySlug = cache(
  async (slug: string): Promise<Product> => {
    return serverApi.get<Product>(
      `/products/${encodeURIComponent(slug)}`
    );
  }
);

export const productsServerApi = {
  async getAll(): Promise<Product[]> {
    return serverApi.get<Product[]>("/products");
  },

  getBySlug: getProductBySlug,
};
