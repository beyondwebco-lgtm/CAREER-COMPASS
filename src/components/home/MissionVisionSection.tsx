import React from "react";
import { MISSION_VISION } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function MissionVisionSection() {
  return (
    <section className="border-t border-slate-100 bg-slate-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Mission & Vision"
            title="Guided by Purpose"
            description="Helping learners build clarity, self-belief, and direction for meaningful academic and professional futures."
          />
        </FadeInSection>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <FadeInSection>
            <div className="h-full rounded-xl border border-slate-200/80 bg-white p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                My Mission
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-navy sm:text-base">
                {MISSION_VISION.mission}
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.05}>
            <div className="h-full rounded-xl border border-slate-200/80 bg-white p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                My Vision
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-navy sm:text-base">
                {MISSION_VISION.vision}
              </p>
            </div>
          </FadeInSection>
        </div>

        <FadeInSection delay={0.08}>
          <div className="mt-8 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_VISION.coreValues.map((value) => (
              <div key={value.name}>
                <p className="font-heading text-sm font-bold text-navy">
                  {value.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {value.summary}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
