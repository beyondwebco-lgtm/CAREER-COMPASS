import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECONDARY_SERVICES, SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function ServicesSection() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Our Primary Services"
            title="Career Guidance & Counselling Services"
            description="Structured career consultancy, psychometric assessments, exam and college planning, motivational support, and parent awareness programmes."
          />
        </FadeInSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <FadeInSection key={service.id} delay={(idx % 4) * 0.04}>
              <ServiceCard service={service} />
            </FadeInSection>
          ))}
        </div>

        {/* Retained Secondary & Institutional Offerings */}
        <FadeInSection delay={0.1}>
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-heading text-lg font-bold text-navy">
                  Additional Services &amp; Institutional Programmes
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Admissions support, motivational speaking, science career
                  awareness, and educator workshops.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
              >
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SECONDARY_SERVICES.map((sec) => (
                <Link
                  key={sec.id}
                  href={sec.learnMoreHref}
                  className="group rounded-xl border border-slate-200/80 bg-surface/60 p-4 transition-colors hover:border-royal/40 hover:bg-surface"
                >
                  <p className="font-heading text-sm font-bold text-navy group-hover:text-royal">
                    {sec.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {sec.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
