import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CAREER_PATHWAY_CARDS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function PathwaysSection() {
  return (
    <section
      id="next-pathways"
      className="scroll-mt-20 border-b border-slate-100 bg-slate-50/60 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Academic Pathways"
            title="Confused About What Comes Next?"
            description="Explore structured stream, diploma, and higher-education options after Class 10 or Intermediate."
          />
        </FadeInSection>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {CAREER_PATHWAY_CARDS.map((card, idx) => (
            <FadeInSection key={card.id} delay={idx * 0.05}>
              <article className="flex h-full flex-col rounded-xl border border-slate-200/80 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <DynamicIcon
                    name={card.iconName}
                    className="h-5 w-5 shrink-0 text-royal"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy sm:text-xl">
                      {card.title}
                    </h3>
                    <p className="text-xs text-muted sm:text-sm">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid flex-1 gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-sm text-navy sm:grid-cols-2">
                  {card.pathways.map((pathway) => (
                    <li key={pathway} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal/70"
                      />
                      <span>{pathway}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-navy"
                  >
                    <span>
                      {card.ctaLabel}
                      <span className="sr-only"> {card.title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
