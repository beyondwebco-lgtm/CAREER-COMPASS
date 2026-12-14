import React from "react";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { DynamicIcon, type IconName } from "@/components/ui/IconMapper";
import type { FaqItem } from "@/data/faqs";
import { getBreadcrumbJsonLd, getServiceJsonLd } from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export interface ServiceFocusCard {
  title: string;
  description: string;
  points?: string[];
  iconName: IconName;
}

export interface ServiceDetailProps {
  path: string;
  breadcrumbTitle: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  serviceJsonLdName: string;
  serviceJsonLdDescription: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  benefitsTitle: string;
  benefits: string[];
  focusEyebrow: string;
  focusTitle: string;
  focusDescription: string;
  focusCards: ServiceFocusCard[];
  faqsTitle: string;
  faqs: FaqItem[];
  defaultEnquiryService: string;
  whatsappContext: string;
  relatedLinks?: Array<{ label: string; href: string }>;
}

export function ServiceDetailTemplate({
  path,
  breadcrumbTitle,
  eyebrow,
  heroTitle,
  heroDescription,
  serviceJsonLdName,
  serviceJsonLdDescription,
  overviewEyebrow,
  overviewTitle,
  overviewParagraphs,
  benefitsTitle,
  benefits,
  focusEyebrow,
  focusTitle,
  focusDescription,
  focusCards,
  faqsTitle,
  faqs,
  defaultEnquiryService,
  whatsappContext,
  relatedLinks,
}: ServiceDetailProps) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: breadcrumbTitle, path },
        ])}
      />
      <JsonLd
        data={getServiceJsonLd(
          serviceJsonLdName,
          serviceJsonLdDescription,
          path
        )}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: breadcrumbTitle },
        ]}
        eyebrow={eyebrow}
        title={heroTitle}
        description={heroDescription}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#service-enquiry"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-light"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            Book a Consultation
          </a>
          <a
            href={buildQuickWhatsAppUrl(whatsappContext)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </div>
      </PageHero>

      {/* Overview & Key Benefits */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={overviewEyebrow}
                title={overviewTitle}
                align="left"
              />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                {overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              {relatedLinks && relatedLinks.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-xl border border-slate-300 bg-surface px-4 py-2 text-xs font-bold text-navy transition-colors hover:border-royal hover:text-royal sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
                <h3 className="font-heading text-xl font-bold text-navy">
                  {benefitsTitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Cards / Pathways */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={focusEyebrow}
            title={focusTitle}
            description={focusDescription}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {focusCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-royal/30 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                  <DynamicIcon name={card.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
                {card.points && card.points.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs font-medium text-ink">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Common Questions" title={faqsTitle} />
          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section
        id="service-enquiry"
        className="scroll-mt-20 bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Book Via WhatsApp"
            title={`Enquire About ${breadcrumbTitle}`}
            description="Complete the form below to compose a pre-filled WhatsApp enquiry addressed to Lakshmi Prasad K S (+91 98851 30286)."
          />
          <div className="mt-10">
            <ConsultationEnquiryForm defaultService={defaultEnquiryService} />
          </div>
        </div>
      </section>
    </>
  );
}
