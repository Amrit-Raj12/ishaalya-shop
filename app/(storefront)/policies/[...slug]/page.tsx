
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  ContentArticle,
} from "@/features/content/components/content-article";

import {
  getContentArticle,
  getContentStaticParams,
  getContentUrl,
} from "@/features/content/lib/content.utils";

import {
  BrandLoader,
} from "@/components/feedback/brand-loader";

interface PolicyPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

// Generate known policy routes at build time.
export function generateStaticParams() {
  return getContentStaticParams("policies");
}

// Generate article-specific metadata.
export async function generateMetadata({
  params,
}: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;

  const article = getContentArticle(
    "policies",
    slug,
  );

  if (!article) {
    notFound();
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  return {
    title: `${article.title} | ISHAALYA`,
    description: article.description,

    alternates: {
      canonical: new URL(
        getContentUrl("policies", slug),
        siteUrl,
      ).toString(),
    },

    robots: {
      index: false,
      follow: true,
    },
  };
}

// Resolve asynchronous route parameters.
async function PolicyPageContent({
  params,
}: PolicyPageProps) {
  const { slug } = await params;

  const article = getContentArticle(
    "policies",
    slug,
  );

  if (!article) {
    notFound();
  }

  return (
    <ContentArticle
      category="policies"
      article={article}
    />
  );
}

export default function PolicyPage({
  params,
}: PolicyPageProps) {
  return (
    <Suspense
      fallback={
        <BrandLoader message="Preparing information..." />
      }
    >
      <PolicyPageContent params={params} />
    </Suspense>
  );
}
