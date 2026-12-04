
import Link from "next/link";
import { ArrowLeft, MoveRight } from "lucide-react";

import { ROUTES } from "@/lib/navigation/routes";

interface NotFoundViewProps {
  title?: string;
  description?: string;
}

export function NotFoundView({
  title = "A thread lost in time",
  description = "The page you are looking for may have moved, or is no longer available.",
}: NotFoundViewProps) {
  return (
    <section className="relative flex min-h-[75svh] flex-col items-center justify-center overflow-hidden bg-surface px-6 py-24 text-center">
      {/* Decorative borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-[#B89454]/20 md:inset-10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-7 border border-[#B89454]/10 md:inset-12"
      />

      <div className="relative z-10 flex flex-col items-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#94743C]">
          The Unstitched Atelier
        </p>

        <div
          aria-hidden="true"
          className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(7rem,20vw,14rem)] leading-none text-[#B89454]"
        >
          404
        </div>

        <div className="my-6 flex items-center gap-4">
          <span className="h-px w-16 bg-[#B89454]/50" />
          <span className="size-2 rotate-45 bg-[#B89454]" />
          <span className="h-px w-16 bg-[#B89454]/50" />
        </div>

        <h1 className="font-[family-name:var(--font-playfair)] text-3xl text-[#2A0006] md:text-5xl">
          {title}
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-on-surface-variant md:text-base">
          {description}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href={ROUTES.HOME}
            className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#2A0006] px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#E7C98F] transition-colors hover:bg-[#49000D]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Return Home
          </Link>

          <Link
            href={`${ROUTES.HOME}#collection`}
            className="group inline-flex min-h-12 items-center justify-center gap-3 border border-[#B89454]/60 px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#2A0006] transition-colors hover:bg-[#E7C98F]/20"
          >
            Explore Collection

            <MoveRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
