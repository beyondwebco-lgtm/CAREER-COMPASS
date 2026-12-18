import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaGallery } from "@/components/gallery/MediaGallery";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function GalleryPreviewSection() {
  const promotionalMedia = GALLERY_ITEMS.filter(
    (item) =>
      item.category === "Promotional Materials" ||
      item.category === "Promotions"
  );
  // Keep homepage light by highlighting the 6 most recent additions; full archive lives on /gallery
  const recentHighlights = promotionalMedia.slice(-6).reverse();

  return (
    <section className="border-b border-slate-100 bg-slate-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Highlights"
              title="Gallery"
              description="Recent sessions, recognitions, and educational outreach moments."
              align="left"
            />
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
            >
              <span>View All ({GALLERY_ITEMS.length}) Photos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInSection>

        <div className="mt-10">
          <MediaGallery
            items={recentHighlights}
            showCategoryTabs={false}
            gridClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      </div>
    </section>
  );
}
