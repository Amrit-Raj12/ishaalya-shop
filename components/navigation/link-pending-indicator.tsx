
"use client";

import { useLinkStatus } from "next/link";
import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

interface LinkPendingIndicatorProps {
  className?: string;
}

export function LinkPendingIndicator({
  className,
}: LinkPendingIndicatorProps) {
  const { pending } = useLinkStatus();

  if (!pending) {
    return null;
  }

  return (
    <span
      role="status"
      aria-label="Navigating"
      className="inline-flex items-center"
    >
      <LoaderCircle
        aria-hidden="true"
        className={cn(
          "size-3 text-secondary motion-safe:animate-spin",
          className,
        )}
      />
    </span>
  );
}
