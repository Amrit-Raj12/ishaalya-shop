
import type { ReactNode } from "react";

import {
  ContentLayout,
} from "@/features/content/components/content-layout";

export default function HelpLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ContentLayout category="help">
      {children}
    </ContentLayout>
  );
}
