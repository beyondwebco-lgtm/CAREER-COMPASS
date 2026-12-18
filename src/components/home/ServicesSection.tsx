import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function ServicesSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Core Services"
              title="Career Guidance & Counselling"
              description="Structured assessment, exam planning, course selection, and mentoring tailored to your goals."
              align="left"
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
            >
              <span>All Services &amp; Workshops</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInSection>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <FadeInSection key={service.id} delay={(idx % 4) * 0.03}>
              <ServiceCard service={service} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
