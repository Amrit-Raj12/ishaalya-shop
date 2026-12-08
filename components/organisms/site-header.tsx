
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { ROUTES } from "@/lib/navigation/routes";

import {
  HeaderSearch,
} from "@/features/search/components/header-search";

import {
  HeaderNavigation,
} from "@/components/navigation/header-navigation";

import {
  MobileNavigation,
} from "@/components/navigation/mobile-navigation";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-surface/95 shadow-[0_1px_8px_rgba(74,14,23,0.06)] backdrop-blur-md">

      {/* Announcement Bar */}
      <div className="w-full bg-primary px-3 py-2 text-on-primary sm:px-5 lg:px-margin">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

          {/* Desktop currency information */}
          <div className="hidden shrink-0 items-center gap-space-sm xl:flex">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-container">
              INR (₹)
            </span>

            <span className="text-outline-variant">
              •
            </span>

            <span className="font-label-sm text-label-sm uppercase tracking-wider text-surface-variant">
              India Delivery
            </span>
          </div>

          {/* Mobile announcement */}
          <p className="w-full text-center text-[9px] font-medium uppercase leading-4 tracking-[0.06em] sm:hidden">
            Complimentary Shipping Above ₹3,999
          </p>

          {/* Tablet and desktop announcement */}
          <p className="hidden min-w-0 flex-1 text-center font-label-sm text-[10px] uppercase leading-4 tracking-wider sm:block lg:text-label-sm">
            Complimentary Pan-India Express Shipping
            on Orders Above ₹3,999
            <span className="hidden lg:inline">
              {" | Worldwide Courier Available"}
            </span>
          </p>

          {/* Desktop concierge */}
          <Link
            href={ROUTES.HELP}
            className="hidden shrink-0 whitespace-nowrap font-label-sm text-label-sm uppercase tracking-widest text-secondary-container transition-colors hover:text-on-primary xl:inline-flex"
          >
            VIP Concierge
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="relative mx-auto grid h-16 w-full max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-b border-secondary/20 px-3 sm:h-20 sm:gap-4 sm:px-6 xl:flex xl:justify-between xl:px-margin">

        {/* Mobile navigation */}
        <div className="flex shrink-0 items-center xl:hidden">
          <Suspense fallback={null}>
            <MobileNavigation />
          </Suspense>
        </div>

        {/* Brand */}
        <Link
          aria-label="Ishaalya home"
          href={ROUTES.HOME}
          className="flex min-w-0 items-center justify-center gap-2 xl:shrink-0 xl:justify-start xl:gap-space-md"
        >
          <Image
            alt="ISHAALYA Brand Logo"
            className="hidden h-8 w-auto shrink-0 object-contain sm:block"
            height={40}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw3x7hrF0_Zfuhq_1zB55507Az5Y1Y8FIhRBEBSqcnus10kWJ7MZECnlSUu3K5OZEwODGgG1UsH6Jn_uTrSrQJXhJl55oE0VT9IeYa0qSHX8z49vX71Lbo-0i-D8m7ammKlLCSsb1TTOiqwgWGAzgnBjywwB9WjSCKwMzlkZHlefJ1YwzV18LtN8tJz-ROl5Cmg1WJtRwkWIlOe48C7iDIzOwr1z28oNTOsYgLkeE-DkDH2rm1wrJW"
            width={240}
          />

          <div className="flex min-w-0 flex-col text-center xl:text-left">
            <span className="whitespace-nowrap font-serif text-[17px] uppercase leading-none tracking-[0.12em] text-primary min-[375px]:text-xl sm:text-2xl xl:font-headline-sm xl:text-headline-sm xl:tracking-widest">
              ISHAALYA
            </span>

            <span className="mt-1 whitespace-nowrap text-[7px] uppercase leading-none tracking-[0.12em] text-secondary min-[375px]:text-[8px] sm:text-[10px] xl:font-label-sm xl:text-label-sm xl:tracking-[0.24em]">
              Unstitched Atelier
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="hidden h-8 w-80 xl:block"
            />
          }
        >
          <HeaderNavigation />
        </Suspense>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:gap-space-md">

          {/* Product search */}
          <HeaderSearch />

          {/* Currency selector */}
          <button
            aria-label="Select currency"
            className="hidden items-center justify-center text-on-surface-variant transition-colors hover:text-primary lg:flex"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">
              public
            </span>
          </button>

          {/* Wishlist */}
          <button
            type="button"
            aria-label="Wishlist"
            className="relative flex size-8 shrink-0 items-center justify-center text-on-surface-variant transition-colors hover:text-primary sm:size-9"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[24px]">
              favorite
            </span>

            <span className="absolute right-0 top-0 flex size-3.5 items-center justify-center rounded-full bg-primary text-[8px] text-on-primary">
              0
            </span>
          </button>

          {/* Shopping bag */}
          <button
            type="button"
            aria-label="Shopping bag"
            className="relative flex size-8 shrink-0 items-center justify-center text-on-surface-variant transition-colors hover:text-primary sm:size-9"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[24px]">
              shopping_bag
            </span>

            <span className="absolute right-0 top-0 flex size-3.5 items-center justify-center rounded-full bg-secondary text-[8px] text-on-secondary">
              0
            </span>
          </button>

          {/* Account */}
          <button
            type="button"
            aria-label="My account"
            className="hidden size-8 shrink-0 items-center justify-center rounded-full bg-primary lg:flex"
          >
            <span className="material-symbols-outlined text-[18px] text-on-primary">
              person
            </span>
          </button>

        </div>
      </div>
    </header>
  );
}
