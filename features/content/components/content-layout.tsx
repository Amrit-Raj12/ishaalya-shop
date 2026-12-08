
import { Suspense, type ReactNode } from "react";

import {
  getContentNavigation,
  getContentUrl,
} from "../lib/content.utils";

import type {
  ContentCategory,
} from "../types/content.types";

import {
  ContentNavigation,
} from "./content-navigation";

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
        <aside>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="space-y-5 border border-secondary/20 p-6 motion-safe:animate-pulse"
              >
                <div className="h-8 w-3/4 bg-surface-container-high" />

                {navigation.map((item) => (
                  <div
                    key={item.href}
                    className="h-10 bg-surface-container-high"
                  />
                ))}
              </div>
            }
          >
            <ContentNavigation
              title={title}
              baseHref={getContentUrl(category)}
              items={navigation}
            />
          </Suspense>
        </aside>

        {/* Route-specific content */}
        <div className="min-w-0">
          {children}
        </div>
      </div>
    </main>
  );
}
