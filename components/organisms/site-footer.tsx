
import Link from "next/link";

import {
  ROUTES,
  dynamicRoutes,
} from "@/lib/navigation/routes";

const collectionLinks = [
  {
    label: "Explore All Collections",
    href: ROUTES.COLLECTIONS,
  },
  {
    label: "All Creations",
    href: ROUTES.PRODUCTS,
  },
  {
    label: "Discover Our Catalogue",
    href: ROUTES.SEARCH,
  },
];

const patronCareLinks = [
  {
    label: "Frequently Asked Questions",
    href: dynamicRoutes.help("faq"),
  },
  {
    label: "Domestic & International Shipping",
    href: dynamicRoutes.policy("shipping"),
  },
  {
    label: "Fabric Care & Preservation",
    href: dynamicRoutes.help("product-care"),
  },
  {
    label: "Returns & Exchanges",
    href: dynamicRoutes.policy("returns"),
  },
  {
    label: "Order Assistance",
    href: dynamicRoutes.help("orders"),
  },
];

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-secondary/20 bg-surface-container-low pb-space-xl pt-space-2xl">
      <div className="mx-auto max-w-7xl px-margin-mobile lg:px-margin">
        <div className="mb-space-2xl grid grid-cols-1 gap-space-xl md:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-space-sm">
            <Link
              aria-label="Ishaalya home"
              className="flex flex-col gap-space-sm"
              href={ROUTES.HOME}
            >
              <span className="font-headline-sm font-serif text-headline-sm uppercase tracking-widest text-primary">
                ISHAALYA
              </span>

              <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
                Unstitched Atelier
              </span>
            </Link>

            <p className="mt-space-xs font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
              Curating regal handcrafted unstitched
              textiles, pure zari weaves, and
              heirloom Indian suit cuts tailored
              to quiet luxury.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="mb-space-md font-label-md text-label-md uppercase tracking-[0.14em] text-primary">
              Atelier Collections
            </h4>

            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              {collectionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer assistance */}
          <div>
            <h4 className="mb-space-md font-label-md text-label-md uppercase tracking-[0.14em] text-primary">
              Patron Care
            </h4>

            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              {patronCareLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge */}
          <div>
            <h4 className="mb-space-md font-label-md text-label-md uppercase tracking-[0.14em] text-primary">
              Private Concierge
            </h4>

            <p className="mb-space-sm font-body-sm text-body-sm text-on-surface-variant">
              Explore our assistance articles
              for guidance about products,
              purchases and delivery.
            </p>

            <Link
              href={ROUTES.HELP}
              className="inline-block border-b border-primary pb-0.5 font-label-md text-label-md uppercase tracking-[0.14em] text-primary transition-colors hover:border-secondary hover:text-secondary"
            >
              Visit Help Center →
            </Link>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-secondary/15 pt-space-md font-label-sm text-label-sm text-on-surface-variant sm:flex-row">
          <p>
            © 2025 ISHAALYA ATELIER.
            Handcrafted in India.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-space-lg">
            <Link
              href={dynamicRoutes.policy("privacy")}
              className="transition-colors hover:text-primary"
            >
              Privacy Charter
            </Link>

            <Link
              href={dynamicRoutes.policy("terms")}
              className="transition-colors hover:text-primary"
            >
              Terms of Heritage
            </Link>

            <Link
              href={dynamicRoutes.policy([
                "returns",
                "refunds",
              ])}
              className="transition-colors hover:text-primary"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
