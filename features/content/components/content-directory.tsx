
import Link from "next/link";

import type {
  ContentCategory,
} from "../types/content.types";

import {
  getContentNavigation,
  getContentBreadcrumbs,
} from "../lib/content.utils";

import {
  ContentBreadcrumb,
} from "./content-breadcrumb";

interface ContentDirectoryProps {
  category: ContentCategory;
}

export function ContentDirectory({
  category,
}: ContentDirectoryProps) {
  const navigation = getContentNavigation(category);

  const isHelp = category === "help";

  return (
    <section className="space-y-8">
      <ContentBreadcrumb
        items={getContentBreadcrumbs(category)}
      />

      <header>
        <h2 className="font-serif text-3xl text-primary md:text-4xl">
          {isHelp
            ? "How May We Assist You?"
            : "Information and Transparency"}
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant">
          {isHelp
            ? "Explore our help articles and discover answers to your questions."
            : "Explore important information about your Ishaalya shopping experience."}
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between border border-secondary/20 bg-surface-container-lowest p-6 transition-all hover:border-secondary/60 hover:shadow-md"
          >
            <div>
              <span
                aria-hidden="true"
                className="text-lg text-secondary"
              >
                ❖
              </span>

              <h3 className="mt-4 font-serif text-xl text-primary">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                {item.description}
              </p>
            </div>

            <span className="mt-6 flex items-center gap-3 text-xs uppercase tracking-widest text-secondary">
              Read More

              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
