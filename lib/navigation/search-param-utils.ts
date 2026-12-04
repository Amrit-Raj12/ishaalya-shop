
export type RawSearchParams = Record<
  string,
  string | string[] | undefined
>;

export function getSingleParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function parsePositiveInteger(
  value: string | undefined,
  fallback: number,
  max = Number.MAX_SAFE_INTEGER,
): number {
  if (!value || !/^\d+$/.test(value)) {
    return fallback;
  }

  const parsed = Number(value);

  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    return fallback;
  }

  return Math.min(parsed, max);
}

export function parseNonNegativeNumber(
  value: string | undefined,
): number | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return undefined;
  }

  return parsed;
}

export function normalizeText(
  value: string | undefined,
  maxLength = 150,
): string | undefined {
  const normalized = value?.trim().slice(0, maxLength);

  return normalized || undefined;
}

export function toRawSearchParams(
  searchParams: URLSearchParams,
): RawSearchParams {
  const result: RawSearchParams = Object.create(null);

  searchParams.forEach((value, key) => {
    const existing = result[key];

    if (existing === undefined) {
      result[key] = value;
      return;
    }

    result[key] = Array.isArray(existing)
      ? [...existing, value]
      : [existing, value];
  });

  return result;
}
