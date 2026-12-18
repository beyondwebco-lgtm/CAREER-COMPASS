import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCE_STAGES } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function AudienceSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Who We Serve"
            title="Career Guidance for Every Stage of Life"
            description="Tailored educational and career support for students, parents, working professionals, and institutions."
          />
        </FadeInSection>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_STAGES.map((stage, idx) => {
            const href =
              stage.id === "institutions"
                ? "/workshops#invite-form"
                : "/contact#consultation-form";

            return (
              <FadeInSection key={stage.id} delay={idx * 0.04}>
                <div className="group flex h-full flex-col rounded-xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-slate-300">
                  <DynamicIcon
                    name={stage.iconName}
                    className="h-5 w-5 text-royal"
                  />

                  <h3 className="mt-4 font-heading text-base font-bold text-navy sm:text-lg">
                    {stage.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {stage.description}
                  </p>

                  <Link
                    href={href}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-royal transition-colors hover:text-navy sm:text-sm"
                  >
                    <span>{stage.ctaLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
