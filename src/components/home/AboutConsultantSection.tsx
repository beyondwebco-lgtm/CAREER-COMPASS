import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MISSION_VISION, SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutConsultantSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About"
              title={SITE_CONFIG.consultantName}
              align="left"
            />
            <p className="mt-1.5 text-sm font-medium text-royal">
              {SITE_CONFIG.qualifications} · {SITE_CONFIG.primaryDesignation}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              Based in {SITE_CONFIG.location}, Pick My Career (supported by{" "}
              {SITE_CONFIG.supportingBrand}) helps students, parents, and
              professionals discover their strengths, understand career
              opportunities, and make confident academic and career decisions.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-royal"
              >
                <span>About Lakshmi Prasad</span>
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
          </div>

          <div className="space-y-6 border-slate-200 lg:col-span-5 lg:border-l lg:pl-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                Mission
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {MISSION_VISION.mission}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                Vision
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {MISSION_VISION.vision}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
