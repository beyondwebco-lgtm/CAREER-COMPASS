import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CAREER_PATHWAY_CARDS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function PathwaysSection() {
  return (
    <section
      id="next-pathways"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Academic & Career Pathways"
            title="Confused About What Comes Next?"
            description="Explore the right educational pathways and career opportunities with professional guidance."
          />
        </FadeInSection>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {CAREER_PATHWAY_CARDS.map((card, idx) => (
            <FadeInSection key={card.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-surface/60 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/35 hover:bg-white hover:shadow-xl hover:shadow-navy/10 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-royal">
                      <DynamicIcon name={card.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-extrabold text-navy">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="mt-6 grid flex-1 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-2">
                  {card.pathways.map((pathway) => (
                    <li
                      key={pathway}
                      className="flex items-start gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-navy shadow-xs"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <span>{pathway}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-2">
                  <Link
                    href={card.href}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal"
                  >
                    <span>
                      {card.ctaLabel}
                      <span className="sr-only"> {card.title}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
