"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BRAND,
  FINANCE_SECTION,
  INSURANCE_SECTION,
  type ServiceCategory,
} from "@/data/content";
import { useServiceSelection } from "@/lib/selection-context";

type DropdownKey = ServiceCategory | null;

function ChevronDownIcon({ rotated }: Readonly<{ rotated: boolean }>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`h-3.5 w-3.5 transition-transform duration-150 ${
        rotated ? "rotate-180" : ""
      }`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function MenuToggleIcon({ open }: Readonly<{ open: boolean }>) {
  return open ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
      <path
        d="M3 6h14M3 10h14M3 14h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function SiteHeader() {
  const { selectService } = useServiceSelection();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<DropdownKey>("insurance");
  const headerRef = useRef<HTMLElement>(null);
  const insuranceBtnRef = useRef<HTMLButtonElement>(null);
  const financeBtnRef = useRef<HTMLButtonElement>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      if (openDropdown !== null) {
        event.preventDefault();
        const previous = openDropdown;
        setOpenDropdown(null);
        requestAnimationFrame(() => {
          if (previous === "insurance") {
            insuranceBtnRef.current?.focus();
          } else {
            financeBtnRef.current?.focus();
          }
        });
        return;
      }

      if (mobileMenuOpen) {
        event.preventDefault();
        setMobileMenuOpen(false);
        requestAnimationFrame(() => {
          mobileMenuBtnRef.current?.focus();
        });
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen, openDropdown]);

  function handleServiceNavigate(category: ServiceCategory, serviceId: string) {
    selectService(category, serviceId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }

  function closeMenus() {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }

  function handleDropdownBlur(event: React.FocusEvent<HTMLDivElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (!nextFocused || !event.currentTarget.contains(nextFocused)) {
      setOpenDropdown(null);
    }
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-hairline bg-alabaster"
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <Link
          href="/#about"
          onClick={closeMenus}
          className="font-serif text-[17px] leading-tight font-medium tracking-[-0.02em] text-navy sm:text-xl"
        >
          {BRAND.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          <Link
            href="/#about"
            onClick={closeMenus}
            className="text-sm font-medium text-charcoal transition-colors hover:text-navy"
          >
            About
          </Link>

          <div className="relative" onBlur={handleDropdownBlur}>
            <button
              ref={insuranceBtnRef}
              type="button"
              aria-expanded={openDropdown === "insurance"}
              aria-controls="nav-dropdown-insurance"
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "insurance" ? null : "insurance",
                )
              }
              className={`inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                openDropdown === "insurance"
                  ? "text-navy"
                  : "text-charcoal hover:text-navy"
              }`}
            >
              <span>Insurance</span>
              <ChevronDownIcon rotated={openDropdown === "insurance"} />
            </button>

            {openDropdown === "insurance" && (
              <div
                id="nav-dropdown-insurance"
                className="absolute top-full left-0 z-50 mt-3 w-72 overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0_14px_32px_-8px_rgba(15,35,66,0.14)]"
              >
                <div className="border-b border-hairline px-4 py-2.5">
                  <p className="text-[11px] font-medium tracking-[0.08em] text-brass-text uppercase">
                    {INSURANCE_SECTION.heading}
                  </p>
                </div>
                <ul className="divide-y divide-hairline">
                  {INSURANCE_SECTION.services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href="/#services"
                        onClick={() =>
                          handleServiceNavigate("insurance", service.id)
                        }
                        className="flex items-baseline gap-3 px-4 py-2.5 text-sm text-charcoal transition-colors hover:bg-alabaster hover:text-navy"
                      >
                        <span className="font-serif text-xs text-brass-text tabular-nums">
                          {service.indexLabel}
                        </span>
                        <span className="font-medium">{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="relative" onBlur={handleDropdownBlur}>
            <button
              ref={financeBtnRef}
              type="button"
              aria-expanded={openDropdown === "finance"}
              aria-controls="nav-dropdown-finance"
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "finance" ? null : "finance",
                )
              }
              className={`inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                openDropdown === "finance"
                  ? "text-navy"
                  : "text-charcoal hover:text-navy"
              }`}
            >
              <span>Finance &amp; Loans</span>
              <ChevronDownIcon rotated={openDropdown === "finance"} />
            </button>

            {openDropdown === "finance" && (
              <div
                id="nav-dropdown-finance"
                className="absolute top-full left-0 z-50 mt-3 w-80 overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0_14px_32px_-8px_rgba(15,35,66,0.14)]"
              >
                <div className="border-b border-hairline px-4 py-2.5">
                  <p className="text-[11px] font-medium tracking-[0.08em] text-brass-text uppercase">
                    {FINANCE_SECTION.heading}
                  </p>
                </div>
                <ul className="divide-y divide-hairline">
                  {FINANCE_SECTION.services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href="/#services"
                        onClick={() =>
                          handleServiceNavigate("finance", service.id)
                        }
                        className="flex items-baseline gap-3 px-4 py-2.5 text-sm text-charcoal transition-colors hover:bg-alabaster hover:text-navy"
                      >
                        <span className="font-serif text-xs text-brass-text tabular-nums">
                          {service.indexLabel}
                        </span>
                        <span className="font-medium">{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link
            href="/#emi-estimator"
            onClick={closeMenus}
            className="text-sm font-medium text-charcoal transition-colors hover:text-navy"
          >
            EMI Estimator
          </Link>

          <Link
            href="/#partners"
            onClick={closeMenus}
            className="text-sm font-medium text-charcoal transition-colors hover:text-navy"
          >
            Partners
          </Link>

          <Link
            href="/#consultation"
            onClick={closeMenus}
            className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-4 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-[#19335c]"
          >
            Request Callback
          </Link>
        </nav>

        <button
          ref={mobileMenuBtnRef}
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-navy lg:hidden"
        >
          <MenuToggleIcon open={mobileMenuOpen} />
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-hairline bg-surface lg:hidden"
        >
          <div className="mx-auto max-w-[1280px] divide-y divide-hairline px-5 py-2 md:px-8">
            <Link
              href="/#about"
              onClick={closeMenus}
              className="block py-3.5 text-sm font-medium text-navy"
            >
              About
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileGroup === "insurance"}
                onClick={() =>
                  setMobileGroup((prev) =>
                    prev === "insurance" ? null : "insurance",
                  )
                }
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-navy"
              >
                <span>Insurance Services (06)</span>
                <ChevronDownIcon rotated={mobileGroup === "insurance"} />
              </button>
              {mobileGroup === "insurance" && (
                <ul className="border-t border-hairline bg-alabaster/60 px-3 py-1">
                  {INSURANCE_SECTION.services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href="/#services"
                        onClick={() =>
                          handleServiceNavigate("insurance", service.id)
                        }
                        className="flex items-baseline gap-3 py-2.5 text-sm text-charcoal hover:text-navy"
                      >
                        <span className="font-serif text-xs text-brass-text tabular-nums">
                          {service.indexLabel}
                        </span>
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={mobileGroup === "finance"}
                onClick={() =>
                  setMobileGroup((prev) =>
                    prev === "finance" ? null : "finance",
                  )
                }
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-navy"
              >
                <span>Finance &amp; Loan Services (08)</span>
                <ChevronDownIcon rotated={mobileGroup === "finance"} />
              </button>
              {mobileGroup === "finance" && (
                <ul className="border-t border-hairline bg-alabaster/60 px-3 py-1">
                  {FINANCE_SECTION.services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href="/#services"
                        onClick={() =>
                          handleServiceNavigate("finance", service.id)
                        }
                        className="flex items-baseline gap-3 py-2.5 text-sm text-charcoal hover:text-navy"
                      >
                        <span className="font-serif text-xs text-brass-text tabular-nums">
                          {service.indexLabel}
                        </span>
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href="/#emi-estimator"
              onClick={closeMenus}
              className="block py-3.5 text-sm font-medium text-navy"
            >
              EMI Estimator
            </Link>

            <Link
              href="/#partners"
              onClick={closeMenus}
              className="block py-3.5 text-sm font-medium text-navy"
            >
              Partners
            </Link>

            <div className="py-4">
              <Link
                href="/#consultation"
                onClick={closeMenus}
                className="inline-flex w-full items-center justify-center rounded-lg border border-navy bg-navy px-4 py-3 text-sm font-medium text-surface"
              >
                Request Callback
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
