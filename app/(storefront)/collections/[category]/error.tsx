
"use client";

import { useEffect } from "react";

import { RouteError } from "@/components/feedback/route-error";

interface CollectionErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function CollectionError({
  error,
  reset,
}: CollectionErrorProps) {
  useEffect(() => {
    console.error("[Collection Details Error]", error);
  }, [error]);

  return (
    <main className="storefront-header-offset min-h-screen bg-surface">
      <RouteError
        title="Unable to unveil this collection"
        description="We encountered an unexpected interruption while preparing this collection. Please try again."
        reset={reset}
      />
    </main>
  );
}
