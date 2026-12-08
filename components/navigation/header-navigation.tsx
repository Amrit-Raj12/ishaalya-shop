
"use client";

import { useActiveSegment } from "@/hooks/use-active-segment";
import { ActiveLink } from "./active-link";
import { LinkPendingIndicator } from "./link-pending-indicator";
import { ROUTES } from "@/lib/navigation/routes";

const navigationItems = [
  {
    label: "Home",
    href: ROUTES.HOME,
    segment: null,
  },
  {
    label: "All Products",
    href: ROUTES.PRODUCTS,
    segment: "products",
  },
  {
    label: "Collections",
    href: ROUTES.COLLECTIONS,
    segment: "collections",
  },
  {
    label: "Help Center",
    href: ROUTES.HELP,
    segment: "help",
  },
];

export function HeaderNavigation() {
  const { segment } = useActiveSegment();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-space-lg xl:flex"
    >
      {navigationItems.map((item) => (
        <ActiveLink
          key={item.href}
          href={item.href}
          match={
            item.href === ROUTES.HOME
              ? "exact"
              : "prefix"
          }
          data-active-section={
            segment === item.segment
              ? "true"
              : undefined
          }
          className="relative inline-flex items-center gap-2 whitespace-nowrap border-b-2 py-space-xs font-label-md text-label-md uppercase tracking-[0.14em] transition-colors"
          activeClassName="border-secondary font-semibold text-primary"
          inactiveClassName="border-transparent text-on-surface-variant hover:text-primary"
        >
          {item.label}

          <LinkPendingIndicator className="absolute -right-4" />
        </ActiveLink>
      ))}
    </nav>
  );
}
