
import type { ReactNode } from "react";

import {
  SiteHeader,
} from "@/components/organisms/site-header";

import {
  SiteFooter,
} from "@/components/organisms/site-footer";

import {
  ScrollToTop,
} from "@/components/navigation/scroll-to-top";

export function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />

      {children}

      <SiteFooter />

      <ScrollToTop threshold={600} />
    </>
  );
}
