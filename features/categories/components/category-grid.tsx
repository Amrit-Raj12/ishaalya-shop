
import "server-only";

import { connection } from "next/server";

import { CategoryCard } from "@/components/molecules/category-card";
import { SectionError } from "@/components/feedback/section-error";

import { categoriesServerApi } from "../api/categories.server";
import type { Category } from "../types/category.types";

export async function CategoryGrid() {
  await connection();

  let categories: Category[];

  try {
    categories = await categoriesServerApi.getAll();
  } catch (error) {
    console.error("[CategoryGrid] Failed to load categories:", error);

    return (
      <SectionError
        title="Unable to load categories"
        description="We could not retrieve our collections at the moment. Please try again."
      />
    );
  }

  if (categories.length === 0) {
    return (
      <p className="py-12 text-center text-on-surface-variant">
        No categories available.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
        />
      ))}
    </div>
  );
}
