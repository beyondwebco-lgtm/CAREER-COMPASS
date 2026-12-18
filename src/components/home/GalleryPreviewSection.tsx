import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaGallery } from "@/components/gallery/MediaGallery";

export function GalleryPreviewSection() {
  const promotionalMedia = GALLERY_ITEMS.filter(
    (item) =>
      item.category === "Promotional Materials" ||
      item.category === "Promotions"
  );
  // Keep homepage ultra-light: show the 3 most recent photos and link to /gallery for all 34
  const recentHighlights = promotionalMedia.slice(-3).reverse();

  return (
    <section className="border-b border-slate-100 bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Gallery"
            title="Recent Highlights"
            align="left"
          />
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
          >
            <span>View Full Gallery ({GALLERY_ITEMS.length})</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8">
          <MediaGallery
            items={recentHighlights}
            showCategoryTabs={false}
            gridClassName="grid gap-5 sm:grid-cols-3"
          />
        </div>
      </div>
    </section>
  );
}
