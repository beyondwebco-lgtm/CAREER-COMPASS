import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { CertificationGallery } from "@/components/certifications/CertificationGallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { CERTIFICATIONS } from "@/data/certifications";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Certifications & Credentials",
  description:
    "View authentic certifications and continuous learning credentials of Lakshmi Prasad K S including Pick My Career Certified Career Consultant, IMPACT Certified Career Guidance Trainer, iGOT Karmayogi, Samagra Shiksha, and Teachers Training Workshop.",
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Certifications", path: "/certifications" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Certifications" },
        ]}
        eyebrow="Credentials & Continuous Learning"
        title="Certifications & Professional Training"
        description="Explore verified certificates across career consultancy, career guidance training, educator workshops, and ongoing professional development. Click any certificate for full-screen zoom or view the original PDF where available."
      />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CertificationGallery items={CERTIFICATIONS} showAllDetails />

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs sm:p-8">
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
              Looking for Certified Career Guidance?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Connect with Lakshmi Prasad K S for personalized career counselling,
              psychometric assessment enquiries, or institutional workshops.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact#consultation-form"
                className="inline-flex min-h-[46px] items-center rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal"
              >
                Book a Consultation
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
