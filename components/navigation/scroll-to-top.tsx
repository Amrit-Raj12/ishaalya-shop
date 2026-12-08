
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
      left: 0,
      behavior: reducedMotion
        ? "instant"
        : "smooth",
    });
  }

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      title="Back to top"
      onClick={scrollToTop}
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`
        fixed bottom-6 right-5 z-40
        flex size-11 items-center justify-center
        cursor-pointer
        rounded-full
        border border-secondary/60
        bg-primary text-secondary
        shadow-[0_5px_20px_rgba(42,0,6,0.2)]
        transition-[opacity,scale,background-color]
        duration-300 ease-in-out
        hover:bg-primary-container
        hover:scale-110
        active:scale-95
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-secondary
        md:bottom-8 md:right-8 md:size-12
        ${
          isVisible
            ? "ishaalya-scroll-bounce opacity-100 scale-100"
            : "pointer-events-none opacity-0 scale-75"
        }
      `}
    >
      <ArrowUp
        aria-hidden="true"
        strokeWidth={1.8}
        className="size-5 md:size-6"
      />
    </button>
  );
}
