import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

export function ConsultationSection() {
  return (
    <section
      id="book-consultation"
      className="scroll-mt-16 bg-slate-50/50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Book a Consultation"
              description="Send your details through WhatsApp or call directly."
              align="left"
            />

            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3 py-3 text-navy transition-colors hover:text-royal"
              >
                <Phone className="h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                <span className="font-semibold">{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-3 text-navy transition-colors hover:text-[#15803D]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <span className="font-semibold">
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </span>
              </a>

              <div className="flex items-center gap-3 py-3 text-muted">
                <MapPin className="h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-royal"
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
          </div>

          <div
            id="consultation-form-panel"
            className="scroll-mt-24 lg:col-span-7"
          >
            <ConsultationEnquiryForm compact />
          </div>
        </div>
      </div>
    </section>
  );
}
