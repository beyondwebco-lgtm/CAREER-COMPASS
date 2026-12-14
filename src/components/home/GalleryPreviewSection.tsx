import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaGallery } from "@/components/gallery/MediaGallery";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function GalleryPreviewSection() {
  const featuredMedia = GALLERY_ITEMS.filter(
    (item) =>
      item.category === "Promotional Materials" ||
      item.category === "Promotions"
  );

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Media & Highlights"
              title="Gallery & Brand Showcase"
              description="Explore official posters, educational awareness materials, and brand highlights. Click any card for full-screen preview with keyboard navigation."
              align="left"
            />
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-royal transition-colors hover:text-navy"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInSection>

        <div className="mt-10">
          <MediaGallery
            items={featuredMedia}
            showCategoryTabs
            gridClassName="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      </div>
    </section>
  );
}
