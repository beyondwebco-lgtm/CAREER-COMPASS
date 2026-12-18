import React from "react";
import { PROCESS_STEPS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Process"
          title="How Counselling Works"
          align="left"
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="border-t border-slate-200 pt-3.5"
            >
              <span className="font-heading text-xs font-bold tracking-widest text-royal">
                {step.number}
              </span>
              <h3 className="mt-1 font-heading text-sm font-bold text-navy sm:text-base">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
