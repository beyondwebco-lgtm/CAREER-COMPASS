"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ChevronDown, Menu, X, CalendarCheck } from "lucide-react";
import { CompassLogo } from "@/components/ui/CompassLogo";
import { NAV_LINKS } from "@/data/site";
import { DROPDOWN_SERVICES } from "@/data/services";

export function Header() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const servicesOpen = servicesOpenPath === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const curr = prev === pathname;
      const val = typeof next === "function" ? next(curr) : next;
      return val ? pathname : null;
    });
  };

  const setServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prev) => {
      const curr = prev === pathname;
      const val = typeof next === "function" ? next(curr) : next;
      return val ? pathname : null;
    });
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpenPath(null);
        setMobileOpenPath(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isServiceRoute =
    pathname === "/services" ||
    pathname === "/psychometric-assessment" ||
    pathname === "/career-counselling" ||
    pathname === "/motivational-speaking" ||
    pathname === "/workshops" ||
    pathname === "/career-guidance-after-10th" ||
    pathname === "/career-guidance-after-intermediate" ||
    pathname === "/competitive-exam-guidance" ||
    pathname === "/college-course-guidance" ||
    pathname === "/scholarships" ||
    pathname === "/personality-development" ||
    pathname === "/parent-awareness";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <CompassLogo
            variant="dark"
            brandFirst="Career"
            brandAccent="Compass"
            showTagline
          />
        </Link>

        {/* Desktop Navigation — strictly single line */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/services"
                ? isServiceRoute
                : pathname === item.href;

            if ("hasDropdown" in item && item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                        isActive
                          ? "bg-surface text-royal font-semibold"
                          : "text-ink/85 hover:bg-surface hover:text-royal"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-label="Toggle services submenu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="rounded-md p-1 text-muted transition-colors hover:bg-surface hover:text-royal"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {servicesOpen && (
                      <m.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full w-80 pt-2"
                      >
                        <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-navy/10">
                          {DROPDOWN_SERVICES.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block rounded-lg px-3 py-2.5 transition-colors ${
                                pathname === sub.href
                                  ? "bg-surface text-royal"
                                  : "hover:bg-surface"
                              }`}
                            >
                              <div className="text-sm font-semibold text-navy">
                                {sub.title}
                              </div>
                              <div className="text-xs text-muted">
                                {sub.description}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                  isActive
                    ? "bg-surface text-royal font-semibold"
                    : "text-ink/85 hover:bg-surface hover:text-royal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact#consultation-form"
            className="ml-1.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-navy px-3.5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-royal xl:ml-2 xl:gap-2 xl:px-5 xl:text-sm"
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
              className="mx-auto max-h-[calc(100dvh-72px)] max-w-7xl space-y-1 overflow-y-auto px-4 py-4 pb-24 sm:px-6"
            >
              {NAV_LINKS.map((item) => {
                if ("hasDropdown" in item && item.hasDropdown) {
                  return (
                    <div key={item.href} className="rounded-xl bg-surface/60">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          className={`flex-1 px-4 py-3 text-base font-semibold ${
                            isServiceRoute ? "text-royal" : "text-navy"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileServicesOpen((prev) => !prev)
                          }
                          aria-expanded={mobileServicesOpen}
                          aria-label="Expand service pages"
                          className="px-4 py-3 text-navy"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <m.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden border-t border-slate-200/80 px-2 py-1.5"
                          >
                            {DROPDOWN_SERVICES.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                                  pathname === sub.href
                                    ? "bg-white text-royal"
                                    : "text-ink/80 hover:bg-white"
                                }`}
                              >
                                {sub.title}
                              </Link>
                            ))}
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-surface text-royal font-semibold"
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-royal"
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
