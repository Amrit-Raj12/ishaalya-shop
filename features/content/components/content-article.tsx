
import type {
  ContentArticle as ContentArticleData,
  ContentCategory,
} from "../types/content.types";

import {
  getContentBreadcrumbs,
} from "../lib/content.utils";

import {
  ContentBreadcrumb,
} from "./content-breadcrumb";

interface ContentArticleProps {
  category: ContentCategory;
  article: ContentArticleData;
}

export function ContentArticle({
  category,
  article,
}: ContentArticleProps) {
  return (
    <article className="space-y-10">
      <ContentBreadcrumb
        items={getContentBreadcrumbs(
          category,
          article.slug,
        )}
      />

      {/* Article heading */}
      <header className="border-b border-secondary/20 pb-8">
        <h2 className="font-serif text-3xl text-primary md:text-5xl">
          {article.title}
        </h2>

        <p className="mt-5 text-base leading-8 text-on-surface-variant">
          {article.description}
        </p>

        {article.updatedAt && (
          <p className="mt-4 text-xs uppercase tracking-widest text-secondary">
            Last updated:{" "}
            <time dateTime={article.updatedAt}>
              {article.updatedAt}
            </time>
          </p>
        )}
      </header>

      {/* Table of contents */}
      <nav
        aria-label="Article contents"
        className="border-l-2 border-secondary/50 bg-surface-container-low p-6"
      >
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-secondary">
          In This Article
        </h3>

        <div className="flex flex-col gap-3">
          {article.sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-sm text-primary transition-colors hover:underline"
            >
              {section.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Article sections */}
      <div className="space-y-10">
        {article.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-36 space-y-5"
          >
            <h3 className="font-serif text-2xl text-primary">
              {section.title}
            </h3>

            {section.paragraphs?.map(
              (paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-8 text-on-surface-variant md:text-base"
                >
                  {paragraph}
                </p>
              ),
            )}

            {section.items && (
              <ul className="space-y-3 pl-5">
                {section.items.map(
                  (item, index) => (
                    <li
                      key={index}
                      className="list-disc text-sm leading-7 text-on-surface-variant marker:text-secondary"
                    >
                      {item}
                    </li>
                  ),
                )}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Decorative divider */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-4 pt-8"
      >
        <span className="h-px flex-1 bg-secondary/20" />
        <span className="text-secondary">
          ❖ ⊰ ❦ ⊱ ❖
        </span>
        <span className="h-px flex-1 bg-secondary/20" />
      </div>
    </article>
  );
}
