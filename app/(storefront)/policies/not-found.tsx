
import Link from "next/link";

import {
  ROUTES,
} from "@/lib/navigation/routes";

export default function PolicyNotFound() {
  return (
    <section className="py-16 text-center">
      <p className="font-serif text-6xl text-secondary">
        404
      </p>

      <h2 className="mt-6 font-serif text-3xl text-primary">
        Information Not Found
      </h2>

      <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-on-surface-variant">
        The policy you are looking for could not
        be found. Please explore our available
        policies.
      </p>

      <Link
        href={ROUTES.POLICIES}
        className="mt-8 inline-flex bg-primary px-8 py-4 text-xs uppercase tracking-widest text-on-primary transition-colors hover:bg-primary-container"
      >
        View All Policies
      </Link>
    </section>
  );
}
