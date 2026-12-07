
"use client";

import { useEffect } from "react";

import {
  RouteError,
} from "@/components/feedback/route-error";

interface SearchErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function SearchError({
  error,
  reset,
}: SearchErrorProps) {
  useEffect(() => {
    console.error("[Search Error]", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-surface pt-28">
      <RouteError
        title="Your discovery was interrupted"
        description="We encountered an unexpected issue while searching our collection. Please try again."
        reset={reset}
      />
    </main>
  );
}
