
"use client";

import { useEffect } from "react";

import {
  RouteError,
} from "@/components/feedback/route-error";

interface CollectionProductErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function CollectionProductError({
  error,
  reset,
}: CollectionProductErrorProps) {
  useEffect(() => {
    console.error(
      "[Collection Product Error]",
      error,
    );
  }, [error]);

  return (
    <main className="min-h-screen bg-surface pt-28">
      <RouteError
        title="Unable to unveil this creation"
        description="We encountered an unexpected interruption while preparing this creation."
        reset={reset}
      />
    </main>
  );
}
