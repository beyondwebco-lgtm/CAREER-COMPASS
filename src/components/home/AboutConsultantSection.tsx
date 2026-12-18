import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MISSION_VISION, SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function AboutConsultantSection() {
  return (
    <section className="border-b border-slate-100 bg-slate-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Consultant Intro */}
          <FadeInSection className="lg:col-span-7">
            <SectionHeading
              eyebrow="About the Consultant"
              title={SITE_CONFIG.consultantName}
              align="left"
            />
            <p className="mt-2 text-sm font-semibold text-royal">
              {SITE_CONFIG.qualifications} · {SITE_CONFIG.primaryDesignation}
            </p>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Welcome to Pick My Career – Career Guidance &amp; Counselling,
                supported by {SITE_CONFIG.supportingBrand} in{" "}
                {SITE_CONFIG.location}. With extensive experience in education,
                teaching, and student mentoring, my goal is to help students
                discover their strengths and make informed career decisions.
              </p>
              <p>
                By combining psychometric assessments, personalised counselling,
                and practical academic information, we bridge the gap between a
                student&apos;s potential and meaningful future opportunities.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-royal"
              >
                <span>Know More About Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/certifications"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
              >
                <span>View Certifications</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeInSection>

          {/* Clean Mission & Vision */}
          <FadeInSection delay={0.06} className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                My Mission
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy sm:text-base">
                {MISSION_VISION.mission}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                My Vision
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy sm:text-base">
                {MISSION_VISION.vision}
              </p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
