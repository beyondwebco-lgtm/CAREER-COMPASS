import React from "react";
import { MapPin, MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { FadeInSection } from "@/components/ui/MotionPrimitives";

export function ConsultationSection() {
  return (
    <section
      id="book-consultation"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <FadeInSection className="lg:col-span-5">
            <SectionHeading
              eyebrow="Take the Next Step"
              title="Your Potential. Your Passion. Your Right Career."
              description="The right knowledge, confidence and guidance can help you build a meaningful future."
              align="left"
            />

            <p className="mt-4 font-heading text-base font-bold text-royal sm:text-lg">
              {SITE_CONFIG.taglines.secondary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#consultation-form-panel"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-royal"
              >
                <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                Book Your Career Consultation
              </a>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Connect on WhatsApp
              </a>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-surface p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-royal">
                  Direct Contact
                </p>
                <div className="mt-4 space-y-3">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-3 rounded-xl bg-white p-3.5 text-sm font-semibold text-navy shadow-sm transition-colors hover:border-royal hover:text-royal"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-gold">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-normal text-muted">
                        Call Directly
                      </span>
                      <span>{SITE_CONFIG.phoneDisplay}</span>
                    </div>
                  </a>

                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-white p-3.5 text-sm font-semibold text-navy shadow-sm transition-colors hover:text-[#15803D]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#15803D] text-white">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-normal text-muted">
                        WhatsApp Enquiries
                      </span>
                      <span>{SITE_CONFIG.whatsappDisplay}</span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 text-sm text-navy shadow-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-royal">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs text-muted">Location</span>
                      <span className="font-semibold">
                        {SITE_CONFIG.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection
            delay={0.08}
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
