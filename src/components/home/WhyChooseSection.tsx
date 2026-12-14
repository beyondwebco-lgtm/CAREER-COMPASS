import React from "react";
import { WHY_CHOOSE_ITEMS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="bg-navy py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Why Pick My Career"
            title="The Right Guidance Makes a Difference"
            description="Every student and professional brings unique potential. Through Pick My Career and Career Compass, guidance focuses on clarity, structured reflection, and continuous learning rather than one-size-fits-all advice."
            theme="dark"
          />
        </FadeInSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <FadeInSection key={item.title} delay={(idx % 3) * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-gold/40 hover:bg-white/[0.07]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <DynamicIcon name={item.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
