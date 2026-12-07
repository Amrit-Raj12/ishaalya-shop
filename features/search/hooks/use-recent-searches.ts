
"use client";

import { useState } from "react";

import {
  getRecentSearches,
  saveRecentSearch,
  clearRecentSearches,
} from "@/features/search/lib/search-storage";

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] =
    useState<string[]>([]);

  function loadSearches() {
    setRecentSearches(getRecentSearches());
  }

  function addSearch(query: string) {
    setRecentSearches(saveRecentSearch(query));
  }

  function clearSearches() {
    clearRecentSearches();
    setRecentSearches([]);
  }

  return {
    recentSearches,
    loadSearches,
    addSearch,
    clearSearches,
  };
}
