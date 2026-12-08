
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

import { ActiveLink } from "./active-link";
import { ROUTES } from "@/lib/navigation/routes";

const navigationItems = [
  { label: "Home", href: ROUTES.HOME },
  { label: "All Products", href: ROUTES.PRODUCTS },
  { label: "Collections", href: ROUTES.COLLECTIONS },
  { label: "Help Center", href: ROUTES.HELP },
  { label: "Our Policies", href: ROUTES.POLICIES },
];

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <MobileNavigationMenu key={pathname} />
  );
}

function MobileNavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const panelRef =
    useRef<HTMLDivElement>(null);

  function closeMenu(restoreFocus = true) {
    setIsOpen(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (
        !panelRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    document.addEventListener(
      "pointerdown",
      handlePointerDown,
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      );
    };
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label={
          isOpen
            ? "Close navigation"
            : "Open navigation"
        }
        aria-expanded={isOpen}
        aria-controls={
          isOpen ? "mobile-navigation-panel" : undefined
        }
        onClick={() => {
          if (isOpen) {
            closeMenu();
          } else {
            setIsOpen(true);
          }
        }}
        className="flex items-center justify-center text-primary"
      >
        {isOpen ? (
          <X className="size-6" />
        ) : (
          <Menu className="size-6" />
        )}
      </button>

      {isOpen && (
        <div
          ref={panelRef}
          id="mobile-navigation-panel"
          tabIndex={-1}
          className="absolute inset-x-0 top-full z-50 max-h-[75dvh] overflow-y-auto border-b border-secondary/25 bg-surface shadow-xl outline-none"
        >
          <div className="space-y-6 px-6 py-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-secondary">
                The Unstitched Atelier
              </p>

              <h2 className="mt-3 font-serif text-3xl text-primary">
                Explore Ishaalya
              </h2>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="divide-y divide-secondary/15"
            >
              {navigationItems.map((item) => (
                <ActiveLink
                  key={item.href}
                  href={item.href}
                  match={
                    item.href === ROUTES.HOME
                      ? "exact"
                      : "prefix"
                  }
                  onClick={() => closeMenu(false)}
                  className="flex items-center justify-between px-3 py-4 text-sm uppercase tracking-widest transition-colors"
                  activeClassName="bg-surface-container-low font-semibold text-primary"
                  inactiveClassName="text-on-surface-variant hover:text-primary"
                >
                  {item.label}

                  <ArrowRight className="size-4 text-secondary" />
                </ActiveLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
