import type { ApiResponse } from "@/lib/api/api.types";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CategoriesResponse = ApiResponse<Category[]>;