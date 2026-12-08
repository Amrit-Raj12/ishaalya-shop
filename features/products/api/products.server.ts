
import "server-only";

import { serverApi } from "@/lib/api/server";

import type { Product } from "../types/product.types";

export const productsServerApi = {
  async getAll(): Promise<Product[]> {
    return serverApi.get<Product[]>("/products");
  },

  async getBySlug(slug: string): Promise<Product> {
    return serverApi.get<Product>(
      `/products/${encodeURIComponent(slug)}`
    );
  },
};
