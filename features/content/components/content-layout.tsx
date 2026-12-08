
import Link from "next/link";
import type { ReactNode } from "react";

import {
  getContentNavigation,
  getContentUrl,
} from "../lib/content.utils";

import type {
  ContentCategory,
} from "../types/content.types";

interface ContentLayoutProps {
  category: ContentCategory;
  children: ReactNode;
}

export function ContentLayout({
  category,
  children,
}: ContentLayoutProps) {
  const navigation = getContentNavigation(category);

  const title =
    category === "policies"
      ? "Our Policies"
      : "Help Center";

  return (
    <main className="min-h-screen bg-surface pt-28">
      {/* Editorial heading */}
      <section className="border-b border-secondary/20 bg-surface-container-low px-5 py-14 text-center md:py-20">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">
          The Unstitched Atelier
        </p>

        <h1 className="mt-5 font-serif text-4xl text-primary md:text-6xl">
          {title}
        </h1>

        <div
          aria-hidden="true"
          className="mt-7 flex items-center justify-center gap-4"
        >
          <span className="h-px w-20 bg-secondary/40" />
          <span className="text-secondary">❖</span>
          <span className="h-px w-20 bg-secondary/40" />
        </div>
      </section>

      {/* Shared content area */}
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 md:px-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-16 lg:py-20">
        {/* Navigation sidebar */}
        <aside>
          <nav
            aria-label={`${title} navigation`}
            className="border border-secondary/20 bg-surface-container-lowest p-6 lg:sticky lg:top-36"
          >
            <Link
              href={getContentUrl(category)}
              className="font-serif text-2xl text-primary"
            >
              {title}
            </Link>

            <div className="my-5 h-px bg-secondary/20" />

            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between gap-3 px-3 py-3 text-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                >
                  <span>{item.title}</span>

                  <span
                    aria-hidden="true"
                    className="text-secondary"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        </aside>

        {/* Route-specific content */}
        <div className="min-w-0">
          {children}
        </div>
      </div>
    </main>
  );
}
