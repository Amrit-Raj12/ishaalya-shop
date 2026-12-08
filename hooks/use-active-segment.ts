
"use client";

import {
  useSelectedLayoutSegment,
  useSelectedLayoutSegments,
} from "next/navigation";

export function useActiveSegment() {
  const segment = useSelectedLayoutSegment();

  const segments = useSelectedLayoutSegments();

  const visibleSegments = segments.filter(
    (item) => !item.startsWith("("),
  );

  function isSegmentActive(
    target: string,
  ): boolean {
    return segment === target;
  }

  return {
    segment,
    segments: visibleSegments,
    isSegmentActive,
  };
}
