
"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface CatalogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getVisiblePages(
  currentPage: number,
  totalPages: number,
): (number | string)[] {
  if (totalPages <= 7) {
    return Array.from(
      { length: totalPages },
      (_, index) => index + 1,
    );
  }

  const pages: (number | string)[] = [1];

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(
    totalPages - 1,
    currentPage + 1,
  );

  if (start > 2) {
    pages.push("start-ellipsis");
  }

  for (let page = start; page <= end; page++) {
    pages.push(page);
  }

  if (end < totalPages - 1) {
    pages.push("end-ellipsis");
  }

  pages.push(totalPages);

  return pages;
}

export function CatalogPagination({
  currentPage,
  totalPages,
  onPageChange,
}: CatalogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getVisiblePages(
    currentPage,
    totalPages,
  );

  return (
    <nav
      aria-label="Product pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() =>
          onPageChange(currentPage - 1)
        }
        className="flex size-10 items-center justify-center border border-secondary/30 text-primary hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>

      {pages.map((page) =>
        typeof page === "string" ? (
          <span
            key={page}
            aria-hidden="true"
            className="px-2 text-secondary"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            aria-label={`Page ${page}`}
            aria-current={
              currentPage === page
                ? "page"
                : undefined
            }
            onClick={() => onPageChange(page)}
            className={`flex size-10 items-center justify-center border text-sm transition-colors ${
              currentPage === page
                ? "border-primary bg-primary text-on-primary"
                : "border-secondary/30 text-primary hover:bg-surface-container-high"
            }`}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() =>
          onPageChange(currentPage + 1)
        }
        className="flex size-10 items-center justify-center border border-secondary/30 text-primary hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
