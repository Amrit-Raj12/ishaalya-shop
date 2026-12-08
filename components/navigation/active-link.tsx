
"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import { useActiveRoute } from "@/hooks/use-active-route";

import type {
  NavigationMatch,
} from "@/lib/navigation/navigation.utils";

type ActiveLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href"
> & {
  href: string;
  match?: NavigationMatch;
  activeClassName?: string;
  inactiveClassName?: string;
};

export function ActiveLink({
  href,
  match = "prefix",
  className,
  activeClassName,
  inactiveClassName,
  children,
  ...props
}: ActiveLinkProps) {
  const isActive = useActiveRoute(
    href,
    match,
  );

  const isCurrentPage = useActiveRoute(
    href,
    "exact",
  );

  return (
    <Link
      {...props}
      href={href}
      aria-current={
        isCurrentPage
          ? "page"
          : isActive
            ? "location"
            : undefined
      }
      className={cn(
        className,
        isActive
          ? activeClassName
          : inactiveClassName,
      )}
    >
      {children}
    </Link>
  );
}
