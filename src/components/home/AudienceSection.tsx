import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCE_STAGES } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function AudienceSection() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Who We Serve"
            title="Career Guidance for Every Stage of Life"
            description="Meaningful decisions look different at school, college, mid-career, and institutional levels. Explore tailored guidance designed for your stage."
          />
        </FadeInSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_STAGES.map((stage, idx) => {
            const href =
              stage.id === "institutions"
                ? "/workshops#invite-form"
                : "/contact#consultation-form";

            return (
              <FadeInSection key={stage.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/35 hover:shadow-xl hover:shadow-navy/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-royal transition-colors group-hover:bg-navy group-hover:text-gold">
                    <DynamicIcon name={stage.iconName} className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-navy">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {stage.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-royal transition-colors hover:text-navy"
                    >
                      <span>{stage.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
