import React from "react";
import { GENERAL_FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function FaqSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Clear answers on counselling sessions, assessments, parent involvement, and workshops."
          />
        </FadeInSection>

        <FadeInSection delay={0.06} className="mt-10">
          <FaqAccordion items={GENERAL_FAQS} />
        </FadeInSection>
      </div>
    </section>
  );
}
