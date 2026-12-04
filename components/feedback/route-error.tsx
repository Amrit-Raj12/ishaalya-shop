
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";

import { ROUTES } from "@/lib/navigation/routes";

interface RouteErrorProps {
  title?: string;
  description?: string;
  reset: () => void;
}

export function RouteError({
  title = "A momentary interruption",
  description = "We couldn't complete your request. Please try again in a moment.",
  reset,
}: RouteErrorProps) {
  return (
    <section
      role="alert"
      className="flex min-h-[65svh] flex-col items-center justify-center bg-surface px-6 py-20 text-center"
    >
      <div className="relative flex size-24 items-center justify-center">
        <div className="absolute inset-0 rotate-45 border border-[#B89454]/40" />

        <div className="absolute inset-2 rotate-45 border border-[#B89454]/20" />

        <TriangleAlert
          className="size-9 text-[#B89454]"
          strokeWidth={1.25}
          aria-hidden="true"
        />
      </div>

      <p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#94743C]">
        Ishaalya Atelier
      </p>

      <h1 className="mt-4 max-w-xl font-[family-name:var(--font-playfair)] text-3xl text-[#2A0006] md:text-5xl">
        {title}
      </h1>

      <p className="mt-5 max-w-md text-sm leading-7 text-on-surface-variant md:text-base">
        {description}
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="group inline-flex min-h-12 items-center justify-center gap-3 border border-[#2A0006] bg-[#2A0006] px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#E7C98F] transition-colors hover:bg-[#49000D]"
        >
          <RefreshCw
            className="size-4 transition-transform duration-500 group-hover:rotate-180"
            aria-hidden="true"
          />

          Try Again
        </button>

        <Link
          href={ROUTES.HOME}
          className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#B89454]/60 px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#2A0006] transition-colors hover:bg-[#E7C98F]/20"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Return Home
        </Link>
      </div>
    </section>
  );
}
