
"use client";

import { ArrowUpRight, Clock3 } from "lucide-react";

interface RecentSearchesProps {
  searches: string[];
  onSelect: (query: string) => void;
  onClear: () => void;
}

export function RecentSearches({
  searches,
  onSelect,
  onClear,
}: RecentSearchesProps) {
  if (searches.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
          Recent Searches
        </h3>

        <button
          type="button"
          onClick={onClear}
          className="text-xs text-on-surface-variant hover:text-primary"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-1">
        {searches.map((query) => (
          <button
            key={query}
            type="button"
            onClick={() => onSelect(query)}
            className="flex w-full items-center gap-3 px-2 py-3 text-left transition-colors hover:bg-surface-container-low"
          >
            <Clock3 className="size-4 shrink-0 text-secondary" />

            <span className="flex-1 truncate text-sm text-primary">
              {query}
            </span>

            <ArrowUpRight className="size-4 text-secondary" />
          </button>
        ))}
      </div>
    </section>
  );
}
