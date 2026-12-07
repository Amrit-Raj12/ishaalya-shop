
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle, X } from "lucide-react";

import {
  dynamicRoutes,
  ROUTES,
} from "@/lib/navigation/routes";

import type {
  ProductCardData,
} from "@/components/molecules/product-card";

import { useProductSearch } from "../hooks/use-product-search";
import { useRecentSearches } from "../hooks/use-recent-searches";

import { SearchInput } from "./search-input";
import { SearchSuggestions } from "./search-suggestions";
import { RecentSearches } from "./recent-searches";

export function HeaderSearch() {
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);

  function closeSearch(restoreFocus = true) {
    setIsOpen(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  return (
    <>
      {/* Existing header search icon */}
      <button
        ref={triggerRef}
        type="button"
        aria-label="Search Catalogue"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => {
          if (isOpen) {
            closeSearch();
          } else {
            setIsOpen(true);
          }
        }}
        className="flex items-center justify-center text-on-surface-variant transition-colors hover:text-primary"
      >
        <span className="material-symbols-outlined text-[20px]">
          {isOpen ? "close" : "search"}
        </span>
      </button>

      {isOpen && (
        <HeaderSearchPanel
          onClose={closeSearch}
        />
      )}
    </>
  );
}

interface HeaderSearchPanelProps {
  onClose: (restoreFocus?: boolean) => void;
}

function HeaderSearchPanel({
  onClose,
}: HeaderSearchPanelProps) {
  const router = useRouter();

  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const listId = useId();
  const titleId = useId();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] =
    useState(-1);

  const {
    suggestions,
    total,
    isSearching,
    isError,
    refetch,
  } = useProductSearch(query);

  const {
    recentSearches,
    loadSearches,
    addSearch,
    clearSearches,
  } = useRecentSearches();

  const normalizedQuery = query.trim();

  const showSuggestions =
    normalizedQuery.length >= 2 &&
    !isSearching &&
    !isError &&
    suggestions.length > 0;

  const currentIndex =
    showSuggestions &&
    activeIndex < suggestions.length
      ? activeIndex
      : -1;

  // Initialize the search panel.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Load recent searches when the panel mounts.
  useEffect(() => {
    loadSearches();
    // Only initialize on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleQueryChange(value: string) {
    setQuery(value);
    setActiveIndex(-1);
  }

  function submitSearch(value = query) {
    const searchQuery = value.trim().slice(0, 150);

    if (!searchQuery) {
      return;
    }

    addSearch(searchQuery);

    onClose(false);

    router.push(
      dynamicRoutes.search(searchQuery),
    );
  }

  function selectProduct(
    product: ProductCardData,
  ) {
    if (normalizedQuery) {
      addSearch(normalizedQuery);
    }

    onClose(false);

    router.push(
      dynamicRoutes.product(product.slug),
    );
  }

  function handleInputKeyDown(
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (!showSuggestions) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        setActiveIndex((previous) =>
          previous >= suggestions.length - 1
            ? 0
            : previous + 1,
        );
        break;

      case "ArrowUp":
        event.preventDefault();

        setActiveIndex((previous) =>
          previous <= 0
            ? suggestions.length - 1
            : previous - 1,
        );
        break;

      case "Enter":
        if (currentIndex >= 0) {
          event.preventDefault();

          const selected =
            suggestions[currentIndex];

          if (selected) {
            selectProduct(selected);
          }
        }
        break;
    }
  }

  // Keep the active suggestion visible.
  useEffect(() => {
    if (currentIndex >= 0) {
      document
        .getElementById(
          `${listId}-${currentIndex}`,
        )
        ?.scrollIntoView({
          block: "nearest",
        });
    }
  }, [currentIndex, listId]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => onClose()}
        className="fixed inset-0 z-40 bg-black/35"
      />

      {/* Search panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-labelledby={titleId}
        className="absolute inset-x-0 top-full z-50 max-h-[75dvh] overflow-y-auto border-b border-secondary/25 bg-surface shadow-2xl"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
          }
        }}
      >
        <div className="mx-auto max-w-3xl space-y-6 px-5 py-8 md:px-10">
          {/* Heading */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-secondary">
                The Unstitched Atelier
              </p>

              <h2
                id={titleId}
                className="mt-2 font-serif text-3xl text-primary"
              >
                Discover Your Creation
              </h2>
            </div>

            <button
              type="button"
              aria-label="Close search"
              onClick={() => onClose()}
              className="flex size-10 items-center justify-center border border-secondary/25 text-primary transition-colors hover:bg-surface-container-high"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Search input */}
          <SearchInput
            inputRef={inputRef}
            value={query}
            onChange={handleQueryChange}
            onSubmit={() => submitSearch()}
            onKeyDown={handleInputKeyDown}
            controlsId={
              showSuggestions
                ? listId
                : undefined
            }
            expanded={
              showSuggestions
                ? true
                : undefined
            }
            activeDescendant={
              currentIndex >= 0
                ? `${listId}-${currentIndex}`
                : undefined
            }
          />

          {/* Search progress */}
          {isSearching && (
            <div
              role="status"
              className="flex items-center justify-center gap-3 py-8 text-sm text-on-surface-variant"
            >
              <LoaderCircle className="size-5 text-secondary motion-safe:animate-spin" />

              Discovering creations...
            </div>
          )}

          {/* Search API failure */}
          {!isSearching &&
            isError &&
            normalizedQuery.length >= 2 && (
              <div className="space-y-3 py-6 text-center">
                <p className="text-sm text-on-surface-variant">
                  Search is temporarily unavailable.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    void refetch();
                  }}
                  className="text-sm text-primary underline"
                >
                  Try Again
                </button>
              </div>
            )}

          {/* Matching products */}
          {showSuggestions && (
            <SearchSuggestions
              products={suggestions}
              activeIndex={currentIndex}
              listId={listId}
              onSelect={selectProduct}
              onActiveIndexChange={setActiveIndex}
            />
          )}

          {/* Empty results */}
          {!isSearching &&
            !isError &&
            normalizedQuery.length >= 2 &&
            suggestions.length === 0 && (
              <div
                role="status"
                className="space-y-3 py-8 text-center"
              >
                <h3 className="font-serif text-2xl text-primary">
                  No matching creations
                </h3>

                <p className="text-sm text-on-surface-variant">
                  Try searching with a different
                  keyword.
                </p>
              </div>
            )}

          {/* Recent searches */}
          {normalizedQuery.length === 0 && (
            <RecentSearches
              searches={recentSearches}
              onSelect={submitSearch}
              onClear={clearSearches}
            />
          )}

          {/* Minimum character guidance */}
          {normalizedQuery.length === 1 && (
            <p className="py-4 text-center text-sm text-on-surface-variant">
              Enter at least two characters to see
              product suggestions.
            </p>
          )}

          {/* Full search results */}
          {normalizedQuery.length > 0 && (
            <button
              type="button"
              onClick={() => submitSearch()}
              className="flex w-full items-center justify-center gap-3 bg-primary px-6 py-4 text-xs uppercase tracking-[0.18em] text-on-primary transition-colors hover:bg-primary-container"
            >
              {showSuggestions
                ? `View All ${total} Results`
                : "View Search Results"}

              <ArrowRight className="size-4" />
            </button>
          )}

          {/* Browse catalog */}
          {normalizedQuery.length === 0 && (
            <button
              type="button"
              onClick={() => {
                onClose(false);
                router.push(ROUTES.PRODUCTS);
              }}
              className="flex w-full items-center justify-center gap-3 border border-secondary/30 px-6 py-4 text-xs uppercase tracking-widest text-primary transition-colors hover:bg-surface-container-low"
            >
              Explore All Products

              <ArrowRight className="size-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
