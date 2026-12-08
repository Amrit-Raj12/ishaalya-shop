
"use client";

import { usePathname } from "next/navigation";

import {
  isActiveRoute,
  type NavigationMatch,
} from "@/lib/navigation/navigation.utils";

export function useActiveRoute(
  href: string,
  match: NavigationMatch = "prefix",
): boolean {
  const pathname = usePathname();

  if (!pathname) {
    return false;
  }

  return isActiveRoute(
    pathname,
    href,
    match,
  );
}
