
import Link from "next/link";

import type {
  ContentBreadcrumbItem,
} from "../types/content.types";

interface ContentBreadcrumbProps {
  items: ContentBreadcrumbItem[];
}

export function ContentBreadcrumb({
  items,
}: ContentBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-on-surface-variant">
        {items.map((item, index) => (
          <li
            key={`${index}-${item.title}`}
            className="flex items-center gap-3"
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="text-secondary"
              >
                ❖
              </span>
            )}

            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.title}
              </Link>
            ) : (
              <span
                aria-current={
                  index === items.length - 1
                    ? "page"
                    : undefined
                }
                className="text-primary"
              >
                {item.title}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
