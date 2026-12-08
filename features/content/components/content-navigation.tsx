
"use client";

import { useSelectedLayoutSegments } from "next/navigation";

import Link from "next/link";

import { ActiveLink } from "@/components/navigation/active-link";

import type {
  ContentNavigationItem,
} from "../types/content.types";

interface ContentNavigationProps {
  title: string;
  baseHref: string;
  items: ContentNavigationItem[];
}

export function ContentNavigation({
  title,
  baseHref,
  items,
}: ContentNavigationProps) {
  const segments = useSelectedLayoutSegments();

  const activeSegments = segments
    .filter(
      (segment) =>
        !segment.startsWith("(") &&
        segment !== "__PAGE__",
    )
    .flatMap((segment) => segment.split("/"));

  const activeSection = activeSegments[0];

  return (
    <nav
      aria-label={`${title} navigation`}
      className="border border-secondary/20 bg-surface-container-lowest p-6 lg:sticky lg:top-36"
    >
      <Link
        href={baseHref}
        className="font-serif text-2xl text-primary"
      >
        {title}
      </Link>

      <div className="my-5 h-px bg-secondary/20" />

      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const relativePath = item.href
            .slice(baseHref.length)
            .split("/")
            .filter(Boolean);

          const isCurrentSection =
            relativePath[0] === activeSection;

          return (
            <ActiveLink
              key={item.href}
              href={item.href}
              match="exact"
              data-active-section={
                isCurrentSection
                  ? "true"
                  : undefined
              }
              className="flex items-center justify-between gap-3 border-l-2 px-3 py-3 text-sm transition-colors"
              activeClassName="border-secondary bg-surface-container-low font-semibold text-primary"
              inactiveClassName="border-transparent text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
            >
              <span>{item.title}</span>

              <span
                aria-hidden="true"
                className="text-secondary"
              >
                →
              </span>
            </ActiveLink>
          );
        })}
      </div>
    </nav>
  );
}
