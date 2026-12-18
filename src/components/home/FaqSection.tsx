import React from "react";
import { GENERAL_FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Common Questions"
        />

        <div className="mt-8">
          <FaqAccordion items={GENERAL_FAQS} />
        </div>
      </div>
    </section>
  );
}
