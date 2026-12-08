
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface ScrollToTopProps {
  threshold?: number;
}

export function ScrollToTop({
  threshold = 600,
}: ScrollToTopProps) {
  const [isVisible, setIsVisible] =
    useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsVisible(
        window.scrollY > threshold,
      );
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true },
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
    };
  }, [threshold]);

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion
        ? "instant"
        : "smooth",
    });
  }

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-30 flex size-12 items-center justify-center border border-secondary/50 bg-primary text-secondary shadow-lg transition-colors hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary md:bottom-8 md:right-8"
    >
      <ArrowUp
        aria-hidden="true"
        className="size-5"
      />
    </button>
  );
}
