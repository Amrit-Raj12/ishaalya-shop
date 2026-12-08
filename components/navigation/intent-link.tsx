
"use client";

import Link from "next/link";

import {
  useRef,
  type ComponentProps,
} from "react";

import {
  useAppNavigation,
} from "@/hooks/use-app-navigation";

type IntentLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "prefetch"
> & {
  href: string;
};

export function IntentLink({
  href,
  onMouseEnter,
  onFocus,
  children,
  ...props
}: IntentLinkProps) {
  const { prefetch } = useAppNavigation();

  const prefetchedHref =
    useRef<string | null>(null);

  function handlePrefetch() {
    if (prefetchedHref.current === href) {
      return;
    }

    prefetchedHref.current = href;

    prefetch(href);
  }

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        handlePrefetch();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        handlePrefetch();
      }}
    >
      {children}
    </Link>
  );
}
