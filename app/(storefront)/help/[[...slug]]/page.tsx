
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  ContentArticle,
} from "@/features/content/components/content-article";

import {
  ContentDirectory,
} from "@/features/content/components/content-directory";

import {
  getContentArticle,
  getContentStaticParams,
  getContentUrl,
} from "@/features/content/lib/content.utils";

import {
  BrandLoader,
} from "@/components/feedback/brand-loader";

interface HelpPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

export function generateStaticParams() {
  return [
    { slug: [] },
    ...getContentStaticParams("help"),
  ];
}

export async function generateMetadata({
  params,
}: HelpPageProps): Promise<Metadata> {
  const { slug } = await params;

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  // Help center landing page.
  if (!slug?.length) {
    return {
      title: "Help Center | ISHAALYA",

      description:
        "Find answers to common questions and explore our customer assistance articles.",

      alternates: {
        canonical: new URL(
          getContentUrl("help"),
          siteUrl,
        ).toString(),
      },
    };
  }

  // Individual help article.
  const article = getContentArticle(
    "help",
    slug,
  );

  if (!article) {
    notFound();
  }

  return {
    title: `${article.title} | ISHAALYA`,
    description: article.description,

    alternates: {
      canonical: new URL(
        getContentUrl("help", slug),
        siteUrl,
      ).toString(),
    },
  };
}

async function HelpPageContent({
  params,
}: HelpPageProps) {
  const { slug } = await params;

  // Optional catch-all base route.
  if (!slug?.length) {
    return (
      <ContentDirectory category="help" />
    );
  }

  // Nested help article route.
  const article = getContentArticle(
    "help",
    slug,
  );

  if (!article) {
    notFound();
  }

  return (
    <ContentArticle
      category="help"
      article={article}
    />
  );
}

export default function HelpPage({
  params,
}: HelpPageProps) {
  return (
    <Suspense
      fallback={
        <BrandLoader message="Preparing your assistance..." />
      }
    >
      <HelpPageContent params={params} />
    </Suspense>
  );
}
