
"use client";

import { useEffect } from "react";

import { RouteError } from "@/components/feedback/route-error";

interface StorefrontErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function StorefrontError({
  error,
  reset,
}: StorefrontErrorProps) {
  useEffect(() => {
    console.error("[Storefront Error]", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-surface pt-28">
      <RouteError
        title="A momentary interruption"
        description="Something unexpected happened while preparing your experience. Please try again."
        reset={reset}
      />
    </main>
  );
}
