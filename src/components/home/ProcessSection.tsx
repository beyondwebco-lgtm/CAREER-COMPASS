import React from "react";
import { PROCESS_STEPS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Career Discovery Process"
            title="Discover Yourself. Choose Your Future."
            description="A clear five-step career discovery journey designed to help you understand your strengths, explore possibilities, and build a focused career roadmap."
          />
        </FadeInSection>

        {/* Desktop Horizontal Compass Timeline */}
        <div className="relative mt-14 hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-8 h-0.5 bg-gradient-to-r from-royal via-gold to-royal"
          />

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <FadeInSection
                key={step.number}
                delay={idx * 0.06}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-navy text-white shadow-md">
                  <DynamicIcon name={step.iconName} className="h-6 w-6 text-gold" />
                  <span className="absolute -right-1 -top-1 rounded-full bg-royal px-2 py-0.5 text-[10px] font-extrabold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                  Step {step.number} – {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </FadeInSection>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Compass Timeline */}
        <div className="relative mt-10 space-y-6 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-6 top-4 w-0.5 bg-gradient-to-b from-royal via-gold to-royal"
          />

          {PROCESS_STEPS.map((step, idx) => (
            <FadeInSection
              key={step.number}
              delay={idx * 0.05}
              className="relative flex items-start gap-5 pl-1"
            >
              <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold shadow-sm">
                <DynamicIcon name={step.iconName} className="h-5 w-5" />
              </div>

              <div className="flex-1 rounded-2xl border border-slate-200 bg-surface/60 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-royal">
                  Step {step.number}
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
