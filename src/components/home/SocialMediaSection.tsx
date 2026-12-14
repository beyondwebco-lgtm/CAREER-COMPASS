import React from "react";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { SOCIAL_LINKS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function SocialMediaSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Learning Channels"
            title="Stay Connected. Keep Learning."
            description="Follow Pick My Career and Lakshmi Prasad K S on Instagram and YouTube for career awareness tips, academic updates, and motivational insights."
          />
        </FadeInSection>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          {SOCIAL_LINKS.map((social, idx) => {
            const isInsta = social.platform === "Instagram";
            return (
              <FadeInSection key={social.platform} delay={idx * 0.06}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-surface/50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:bg-white hover:shadow-xl hover:shadow-navy/10 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
                          isInsta ? "bg-navy" : "bg-[#B91C1C]"
                        }`}
                      >
                        {isInsta ? (
                          <InstagramIcon className="h-5 w-5 text-gold" />
                        ) : (
                          <YoutubeIcon className="h-5 w-5" />
                        )}
                      </span>
                      <div>
                        <p className="font-heading text-lg font-bold text-navy">
                          {social.platform}
                        </p>
                        <p className="text-sm font-semibold text-royal">
                          {social.displayHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {social.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {social.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-navy"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </a>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
