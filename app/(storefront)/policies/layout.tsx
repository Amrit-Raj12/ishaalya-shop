
import type { ReactNode } from "react";

import {
  ContentLayout,
} from "@/features/content/components/content-layout";

export default function PoliciesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ContentLayout category="policies">
      {children}
    </ContentLayout>
  );
}
