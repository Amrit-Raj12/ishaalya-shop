
"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { ROUTES } from "@/lib/navigation/routes";

interface NavigationOptions {
  scroll?: boolean;
}

function isInternalHref(href: string): boolean {
  if (!href.startsWith("/")) {
    return false;
  }

  try {
    const url = new URL(
      href,
      window.location.origin,
    );

    return url.origin === window.location.origin;
  } catch {
    return false;
  }
}

export function useAppNavigation() {
  const router = useRouter();

  const push = useCallback(
    (
      href: string,
      options?: NavigationOptions,
    ) => {
      if (!isInternalHref(href)) {
        return;
      }

      router.push(href, options);
    },
    [router],
  );

  const replace = useCallback(
    (
      href: string,
      options?: NavigationOptions,
    ) => {
      if (!isInternalHref(href)) {
        return;
      }

      router.replace(href, options);
    },
    [router],
  );

  const prefetch = useCallback(
    (href: string) => {
      if (!isInternalHref(href)) {
        return;
      }

      router.prefetch(href);
    },
    [router],
  );

  const back = useCallback(() => {
    router.back();
  }, [router]);

  const forward = useCallback(() => {
    router.forward();
  }, [router]);

  const refresh = useCallback(() => {
    router.refresh();
  }, [router]);

  const goHome = useCallback(() => {
    router.push(ROUTES.HOME);
  }, [router]);

  return {
    push,
    replace,
    prefetch,
    back,
    forward,
    refresh,
    goHome,
  };
}
