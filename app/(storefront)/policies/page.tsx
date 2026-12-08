
import type { Metadata } from "next";

import {
  ContentDirectory,
} from "@/features/content/components/content-directory";

export const metadata: Metadata = {
  title: "Our Policies | ISHAALYA",
  description:
    "Explore privacy, shipping, returns and other important information about Ishaalya.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function PoliciesPage() {
  return (
    <ContentDirectory category="policies" />
  );
}
