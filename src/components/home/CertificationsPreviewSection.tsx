import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertificationGallery } from "@/components/certifications/CertificationGallery";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function CertificationsPreviewSection() {
  return (
    <section className="border-b border-slate-100 bg-slate-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Verified Credentials"
              title="Certifications & Training"
              description="Professional certifications across career counselling, educator workshops, and continuous learning."
              align="left"
            />
            <Link
              href="/certifications"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
            >
              <span>Full Certification Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInSection>

        <div className="mt-10">
          <CertificationGallery items={CERTIFICATIONS} showAllDetails={false} />
        </div>
      </div>
    </section>
  );
}
