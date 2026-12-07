
const STORAGE_KEY = "ishaalya:recent-searches";
const MAX_RECENT_SEARCHES = 6;

export function getRecentSearches(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const value = localStorage.getItem(STORAGE_KEY);

    if (!value) {
      return [];
    }

    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(
        (item): item is string =>
          typeof item === "string" &&
          item.trim().length > 0,
      )
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

export function saveRecentSearch(
  query: string,
): string[] {
  const normalized = query.trim().slice(0, 150);

  const existing = getRecentSearches();

  if (!normalized) {
    return existing;
  }

  const updated = [
    normalized,
    ...existing.filter(
      (item) =>
        item.toLowerCase() !==
        normalized.toLowerCase(),
    ),
  ].slice(0, MAX_RECENT_SEARCHES);

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated),
    );
  } catch {
    // Storage may be unavailable.
  }

  return updated;
}

export function clearRecentSearches(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage may be unavailable.
  }
}
