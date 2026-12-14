import React from "react";
import { Compass, Eye, ShieldCheck } from "lucide-react";
import { MISSION_VISION } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function MissionVisionSection() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Mission & Vision"
            title="Guided by Purpose. Focused on Every Student."
            description="Helping learners build clarity, self-belief, and direction for meaningful academic and professional futures."
          />
        </FadeInSection>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FadeInSection>
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-xl hover:shadow-navy/10 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-royal">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                My Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {MISSION_VISION.mission}
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.06}>
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-xl hover:shadow-navy/10 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal text-white transition-colors group-hover:bg-navy group-hover:text-gold">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                My Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {MISSION_VISION.vision}
              </p>
            </div>
          </FadeInSection>
        </div>

        <FadeInSection delay={0.1}>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="font-heading text-lg font-bold text-navy">
              Core Values
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MISSION_VISION.coreValues.map((value) => (
                <div
                  key={value.name}
                  className="flex items-start gap-3 rounded-xl bg-surface/70 p-4"
                >
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-royal"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-navy">
                      {value.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {value.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
