import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertificationGallery } from "@/components/certifications/CertificationGallery";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function CertificationsPreviewSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Verified Credentials"
              title="Certifications & Continuous Learning"
              description="Professional certifications in career consulting, career guidance training, educator workshops, and structured learning programs."
              align="left"
            />
            <Link
              href="/certifications"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-royal transition-colors hover:text-navy"
            >
              <span>View Full Certification Gallery</span>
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
