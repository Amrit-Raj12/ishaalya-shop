
import type { ReactNode } from "react";

import { StorefrontLayout } from "@/components/templates/storefront-layout";

interface StorefrontRouteLayoutProps {
  children: ReactNode;
}

export default function StorefrontRouteLayout({
  children,
}: StorefrontRouteLayoutProps) {
  return (
    <StorefrontLayout>
      {children}
    </StorefrontLayout>
  );
}
