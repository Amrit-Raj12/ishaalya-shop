
"use client";

import { useEffect } from "react";

import "./globals.css";

interface GlobalErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps) {
  useEffect(() => {
    console.error("[Global Application Error]", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#FFF8EE",
          color: "#2A0006",
          fontFamily: "Georgia, serif",
        }}
      >
        <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-20 text-center">
          <div className="flex size-24 rotate-45 items-center justify-center border border-[#B89454]">
            <span className="-rotate-45 text-4xl">I</span>
          </div>

          <p className="mt-12 text-xs uppercase tracking-[0.35em] text-[#94743C]">
            ISHAALYA
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl">
            Something went wrong
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-[#806A48]">
            We encountered an unexpected interruption.
            Please try again to continue your experience.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="border border-[#2A0006] bg-[#2A0006] px-8 py-4 text-xs uppercase tracking-widest text-[#E7C98F]"
            >
              Try Again
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-[#B89454] px-8 py-4 text-xs uppercase tracking-widest"
            >
              Reload Application
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
