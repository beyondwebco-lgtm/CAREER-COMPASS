import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MediaGallery } from "@/components/gallery/MediaGallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery & Media",
  description:
    "Browse authentic certifications and Career Compass promotional materials featuring Lakshmi Prasad K S in Chittoor, Andhra Pradesh.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        eyebrow="Media & Credentials"
        title="Pick My Career & Career Compass Gallery"
        description="Authentic certifications and official promotional materials featuring Lakshmi Prasad K S. Click any item to open the full-screen viewer with keyboard arrow navigation."
      />

      <section className="bg-slate-50/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MediaGallery />
        </div>
      </section>
    </>
  );
}
