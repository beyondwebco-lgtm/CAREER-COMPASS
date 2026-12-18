import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";

export function ServicesSection() {
  return (
    <section
      id="next-pathways"
      className="scroll-mt-16 border-b border-slate-100 bg-slate-50/50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Services"
            title="Career Guidance & Counselling"
            description="Focused support for students, parents, and institutions."
            align="left"
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
          >
            <span>All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Clean 2-column typographic list — no heavy card boxes */}
        <div className="mt-8 grid divide-y divide-slate-200/80 border-y border-slate-200/80 md:grid-cols-2 md:divide-y-0">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.id}
              href={service.learnMoreHref}
              className={`group flex items-start gap-4 py-5 transition-colors hover:bg-white/80 ${
                idx % 2 === 0 ? "md:pr-8" : "md:border-l md:border-slate-200/80 md:pl-8"
              } ${idx < SERVICES.length - 2 ? "md:border-b md:border-slate-200/80" : ""}`}
            >
              <DynamicIcon
                name={service.iconName}
                className="mt-0.5 h-5 w-5 shrink-0 text-royal"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-base font-semibold text-navy group-hover:text-royal">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {service.shortDescription}
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-royal"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        {/* Simple quick links for Class 10, Class 12 & Workshops */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-royal sm:text-sm">
          <Link
            href="/career-guidance-after-10th"
            className="inline-flex items-center gap-1 hover:text-navy"
          >
            After Class 10 Options <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/career-guidance-after-intermediate"
            className="inline-flex items-center gap-1 hover:text-navy"
          >
            After Intermediate / Class 12 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/workshops"
            className="inline-flex items-center gap-1 hover:text-navy"
          >
            School &amp; College Workshops <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
