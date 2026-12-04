
"use client";

import { useEffect } from "react";

import {
  RouteError,
} from "@/components/feedback/route-error";

interface ProductsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function ProductsError({
  error,
  reset,
}: ProductsErrorProps) {
  useEffect(() => {
    console.error("[Product Catalog Error]", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-surface pt-28">
      <RouteError
        title="Our collection is momentarily unavailable"
        description="We encountered an unexpected interruption while preparing our collection."
        reset={reset}
      />
    </main>
  );
}
