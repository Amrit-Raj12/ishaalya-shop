
export type ContentCategory = "policies" | "help";

export interface ContentSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface ContentArticle {
  slug: string[];
  title: string;
  description: string;
  sections: ContentSection[];
  updatedAt?: string;
}

export interface ContentNavigationItem {
  title: string;
  href: string;
  description?: string;
}

export interface ContentBreadcrumbItem {
  title: string;
  href?: string;
}
