import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { FadeInSection } from "@/components/ui/MotionPrimitives";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

export function ConsultationSection() {
  return (
    <section
      id="book-consultation"
      className="scroll-mt-20 bg-slate-50/60 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <FadeInSection className="lg:col-span-5">
            <SectionHeading
              eyebrow="Book a Consultation"
              title="Your Potential. Your Passion. Your Right Career."
              description="Take the first step toward clarity and informed career decisions."
              align="left"
            />

            <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3.5 py-3.5 text-sm text-navy transition-colors hover:text-royal"
              >
                <Phone className="h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-muted">Call Directly</span>
                  <span className="font-semibold">{SITE_CONFIG.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 py-3.5 text-sm text-navy transition-colors hover:text-[#15803D]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-muted">WhatsApp</span>
                  <span className="font-semibold">
                    {SITE_CONFIG.whatsappDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 py-3.5 text-sm text-navy">
                <MapPin
                  className="h-4 w-4 shrink-0 text-royal"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-muted">Location</span>
                  <span className="font-semibold">{SITE_CONFIG.location}</span>
                </div>
              </div>
            </div>

            {/* Clean inline social links */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-navy transition-colors hover:text-royal sm:text-sm"
                >
                  {social.platform === "Instagram" ? (
                    <InstagramIcon className="h-4 w-4 text-royal" />
                  ) : (
                    <YoutubeIcon className="h-4 w-4 text-[#B91C1C]" />
                  )}
                  <span>{social.displayHandle}</span>
                </a>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection
            delay={0.06}
            className="scroll-mt-24 lg:col-span-7"
          >
            <div id="consultation-form-panel" className="scroll-mt-24">
              <ConsultationEnquiryForm />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
