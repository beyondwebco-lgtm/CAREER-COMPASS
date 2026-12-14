import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function AboutConsultantSection() {
  const badgeItems = [
    "Career Counsellor",
    "Educator",
    "Motivational Speaker",
    "Certified Trainer",
    "Pick My Career Consultant",
    "IMPACT Certified Trainer – 119 Batch",
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Card */}
          <FadeInSection className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-surface to-slate-100 pt-8 shadow-lg shadow-navy/5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-royal/15"
              />
              <div className="relative flex justify-center px-6">
                <Image
                  src="/images/consultant/lakshmi-prasad-portrait.webp"
                  alt="Lakshmi Prasad K S, M.Sc. (Physics), B.Ed."
                  width={460}
                  height={511}
                  loading="lazy"
                  className="h-auto w-full max-w-[340px] object-contain"
                />
              </div>
              <div className="border-t border-slate-200 bg-white px-6 py-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-heading text-lg font-bold text-navy">
                      {SITE_CONFIG.consultantName}
                    </p>
                    <p className="text-xs font-semibold text-royal">
                      {SITE_CONFIG.qualifications}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy">
                    <MapPin className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                    Chittoor, AP
                  </span>
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Content */}
          <FadeInSection delay={0.08} className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title="Lakshmi Prasad K S"
              align="left"
            />

            <p className="mt-3 font-heading text-base font-bold text-royal sm:text-lg">
              {SITE_CONFIG.primaryDesignation}
            </p>

            <p className="mt-2 inline-block rounded-lg bg-gold/20 px-3 py-1 text-xs font-bold text-navy sm:text-sm">
              {SITE_CONFIG.qualifications} · {SITE_CONFIG.brandName} ({SITE_CONFIG.supportingBrand})
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p className="font-semibold text-navy">
                Welcome to Pick My Career – Career Guidance &amp; Counselling.
              </p>
              <p>
                I am Lakshmi Prasad K S, an educator, career counsellor,
                motivational speaker and certified trainer with a strong passion
                for empowering students and guiding them towards successful
                careers.
              </p>
              <p>
                With extensive experience in education, teaching and student
                mentoring, my mission is to help students discover their
                strengths, identify their interests and make informed career
                decisions.
              </p>
              <p>
                Through Pick My Career, I aim to bridge the gap between
                students&apos; potential and career opportunities by providing
                structured career guidance, psychometric assessments,
                personalised counselling and practical career information.
              </p>
            </div>

            {/* Clean Credential Badges */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {badgeItems.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-surface px-3.5 py-2 text-xs font-semibold text-navy"
                >
                  <Award className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-royal"
              >
                Know More About Me
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
              <Link
                href="/certifications"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-royal hover:bg-surface"
              >
                View Certifications
              </Link>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
