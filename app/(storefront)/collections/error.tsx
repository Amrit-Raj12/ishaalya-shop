
"use client";

import { useEffect } from "react";

import {
  RouteError,
} from "@/components/feedback/route-error";

interface CollectionsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function CollectionsError({
  error,
  reset,
}: CollectionsErrorProps) {
  useEffect(() => {
    console.error("[Collections Error]", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-surface pt-28">
      <RouteError
        title="A momentary interruption"
        description="We encountered an unexpected issue while preparing our collections."
        reset={reset}
      />
    </main>
  );
}
