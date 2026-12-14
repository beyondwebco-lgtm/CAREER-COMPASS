import React from "react";
import { GENERAL_FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function FaqSection() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Clear answers on career counselling, psychometric assessments, parent involvement, and institutional workshops."
          />
        </FadeInSection>

        <FadeInSection delay={0.08} className="mt-10">
          <FaqAccordion items={GENERAL_FAQS} />
        </FadeInSection>
      </div>
    </section>
  );
}
