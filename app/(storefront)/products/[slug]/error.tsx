
"use client";

import { useEffect } from "react";

import { RouteError } from "@/components/feedback/route-error";

interface ProductErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function ProductError({
  error,
  reset,
}: ProductErrorProps) {
  useEffect(() => {
    console.error("[Product Details Error]", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-surface pt-28">
      <RouteError
        title="Unable to unveil this creation"
        description="We encountered a problem while loading this product. Please try again in a moment."
        reset={reset}
      />
    </main>
  );
}
