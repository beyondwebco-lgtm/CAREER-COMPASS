import React from "react";
import { PROCESS_STEPS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="How It Works"
            title="Discover Yourself. Choose Your Future."
            description="A clear five-step counselling journey from initial conversation to an actionable career roadmap."
          />
        </FadeInSection>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, idx) => (
            <FadeInSection
              key={step.number}
              delay={idx * 0.04}
              className="border-t border-slate-200 pt-4"
            >
              <span className="font-heading text-xs font-bold tracking-widest text-royal">
                {step.number}
              </span>
              <h3 className="mt-1.5 font-heading text-base font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
