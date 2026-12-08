
import { policies } from "../data/policies";
import { helpArticles } from "../data/help-articles";

import type {
  ContentArticle,
  ContentCategory,
  ContentBreadcrumbItem,
  ContentNavigationItem,
} from "../types/content.types";

export function getContentArticles(
  category: ContentCategory,
): ContentArticle[] {
  return category === "policies"
    ? policies
    : helpArticles;
}

export function getContentUrl(
  category: ContentCategory,
  slug: string[] = [],
): string {
  const path = slug
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return path
    ? `/${category}/${path}`
    : `/${category}`;
}

export function getContentArticle(
  category: ContentCategory,
  slug: string[],
): ContentArticle | undefined {
  return getContentArticles(category).find(
    (article) =>
      article.slug.length === slug.length &&
      article.slug.every(
        (segment, index) => segment === slug[index],
      ),
  );
}

export function getContentNavigation(
  category: ContentCategory,
): ContentNavigationItem[] {
  return getContentArticles(category).map(
    (article) => ({
      title: article.title,
      href: getContentUrl(category, article.slug),
      description: article.description,
    }),
  );
}

export function getContentBreadcrumbs(
  category: ContentCategory,
  slug: string[] = [],
): ContentBreadcrumbItem[] {
  const items: ContentBreadcrumbItem[] = [
    {
      title: "Home",
      href: "/",
    },
    {
      title:
        category === "policies"
          ? "Policies"
          : "Help Center",
      href: slug.length
        ? getContentUrl(category)
        : undefined,
    },
  ];

  slug.forEach((segment, index) => {
    const currentSlug = slug.slice(0, index + 1);

    const article = getContentArticle(
      category,
      currentSlug,
    );

    const isLast = index === slug.length - 1;

    items.push({
      title:
        article?.title ??
        segment.replace(/-/g, " "),

      href:
        !isLast && article
          ? getContentUrl(category, currentSlug)
          : undefined,
    });
  });

  return items;
}

export function getContentStaticParams(
  category: ContentCategory,
): { slug: string[] }[] {
  return getContentArticles(category).map(
    (article) => ({
      slug: article.slug,
    }),
  );
}
