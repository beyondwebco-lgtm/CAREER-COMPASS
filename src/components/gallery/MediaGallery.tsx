"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  ALL_GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

interface MediaGalleryProps {
  items?: GalleryItem[];
  showCategoryTabs?: boolean;
  gridClassName?: string;
}

export function MediaGallery({
  items = GALLERY_ITEMS,
  showCategoryTabs = true,
  gridClassName = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
}: MediaGalleryProps) {
  // Only expose categories that have actual supplied assets
  const activeCategories = ALL_GALLERY_CATEGORIES.filter((cat) =>
    items.some((item) => item.category === cat)
  );

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (activeIndex === null) return;
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    }

    if (activeIndex !== null) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, filteredItems.length]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div>
      {/* Category Filter Pills (non-empty categories only) */}
      {showCategoryTabs && activeCategories.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => {
              setSelectedCategory("All");
              setActiveIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              selectedCategory === "All"
                ? "bg-navy text-white shadow-sm"
                : "border border-slate-200 bg-white text-navy hover:bg-surface"
            }`}
          >
            All ({items.length})
          </button>

          {activeCategories.map((cat) => {
            const count = items.filter((i) => i.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-navy text-white shadow-sm"
                    : "border border-slate-200 bg-white text-navy hover:bg-surface"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Media Grid */}
      <div className={gridClassName}>
        {filteredItems.map((item, idx) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-xl hover:shadow-navy/10"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open full-screen view of ${item.title}`}
              className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-slate-100 bg-surface p-3"
            >
              <Image
                src={item.imageSrc}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className="max-h-full max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-navy/90 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-sm">
                <Maximize2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                View
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <span className="inline-block w-fit rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-royal">
                {item.category}
              </span>
              <h3 className="mt-2.5 font-heading text-base font-bold text-navy sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Full-Screen Accessible Lightbox with Keyboard Navigation */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-navy/95 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-4 py-3 text-white sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {activeItem.category} · {activeIndex + 1} of{" "}
                  {filteredItems.length}
                </p>
                <h3 className="truncate font-heading text-base font-bold sm:text-lg">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close viewer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) setActiveIndex(null);
              }}
              className="relative flex flex-1 items-center justify-center p-4 sm:p-10"
            >
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/80 text-white shadow-lg transition-colors hover:bg-royal sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              <m.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="flex max-h-[78vh] max-w-[85vw] flex-col items-center"
              >
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="max-h-[72vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-2xl"
                />
                <p className="mt-3 max-w-2xl text-center text-xs text-slate-200 sm:text-sm">
                  {activeItem.description}
                </p>
              </m.div>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % filteredItems.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/80 text-white shadow-lg transition-colors hover:bg-royal sm:right-6"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
