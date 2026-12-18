"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { CalendarCheck, Menu, X } from "lucide-react";
import { CompassLogo } from "@/components/ui/CompassLogo";
import { NAV_LINKS } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const mobileOpen = mobileOpenPath === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const curr = prev === pathname;
      const val = typeof next === "function" ? next(curr) : next;
      return val ? pathname : null;
    });
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpenPath(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <CompassLogo
            variant="dark"
            brandFirst="CAREER"
            brandAccent="COMPASS"
            showTagline
          />
        </Link>

        {/* Desktop Navigation — strictly single line */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-surface font-semibold text-royal"
                    : "text-ink/85 hover:bg-surface hover:text-royal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact#consultation-form"
            className="ml-2 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-royal"
          >
            <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            Book a Consultation
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy transition-colors hover:bg-surface lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-h-[calc(100dvh-64px)] max-w-7xl space-y-1 overflow-y-auto px-4 py-4 pb-24 sm:px-6"
            >
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-surface font-semibold text-royal"
                        : "text-ink hover:bg-surface"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  href="/contact#consultation-form"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-royal"
                >
                  <CalendarCheck
                    className="h-5 w-5 text-gold"
                    aria-hidden="true"
                  />
                  Book a Consultation
                </Link>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
