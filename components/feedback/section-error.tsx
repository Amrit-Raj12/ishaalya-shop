
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, TriangleAlert } from "lucide-react";

interface SectionErrorProps {
  title?: string;
  description?: string;
}

export function SectionError({
  title = "Unable to load content",
  description = "Please try again in a moment.",
}: SectionErrorProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  function handleRetry() {
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      role="alert"
      aria-busy={isPending}
      className="flex flex-col items-center justify-center px-6 py-12 text-center"
    >
      <TriangleAlert
        aria-hidden="true"
        strokeWidth={1.5}
        className="mb-4 size-8 text-secondary"
      />

      <h3 className="font-serif text-xl text-primary">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-relaxed text-on-surface-variant">
        {description}
      </p>

      <button
        type="button"
        onClick={handleRetry}
        disabled={isPending}
        className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 border border-primary bg-primary px-6 py-3 text-xs font-medium uppercase tracking-widest text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw
          aria-hidden="true"
          className={`size-4 ${
            isPending ? "motion-safe:animate-spin" : ""
          }`}
        />

        {isPending ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}
