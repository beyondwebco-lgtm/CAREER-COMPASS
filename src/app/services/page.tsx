import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { SECONDARY_SERVICES, SERVICES } from "@/data/services";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Career Guidance & Counselling Services",
  description:
    "Explore career guidance after 10th and Intermediate, psychometric career assessments, personalised counselling, competitive exam guidance, college selection, scholarships, personality development, and parent awareness programmes in Chittoor.",
  path: "/services",
});

export default function ServicesPage() {
  const allServices = [...SERVICES, ...SECONDARY_SERVICES];

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={getServiceJsonLd(
          "Career Guidance and Counselling Services",
          "Comprehensive career guidance including post-10th and Intermediate guidance, psychometric assessment, personalised counselling, competitive exam guidance, college selection, scholarships, personality development, and parent awareness.",
          "/services"
        )}
      />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Pick My Career · Services"
        title="Career Guidance & Counselling Services"
        description="Structured guidance supporting students after Class 10 and Intermediate, parents, working professionals, and educational institutions across Chittoor and Andhra Pradesh."
      />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Primary Services"
            title="Core Career Guidance Offerings"
            description="Select any service below to explore detailed benefits, pathways, FAQs, or send a direct WhatsApp enquiry."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service) => (
              <article
                id={service.id}
                key={service.id}
                className="flex scroll-mt-24 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-royal/35 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-royal">
                  <DynamicIcon name={service.iconName} className="h-6 w-6" />
                </div>

                <h2 className="mt-5 font-heading text-xl font-bold text-navy">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {service.longDescription}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <Link
                    href={service.learnMoreHref}
                    className="inline-flex items-center gap-1 text-sm font-bold text-royal hover:text-navy"
                  >
                    <span>
                      Explore Details
                      <span className="sr-only"> for {service.title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildQuickWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-royal"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    Enquire Now
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get Started"
            title="Enquire About a Career Guidance Service"
            description="Select the service you are looking for and send your enquiry directly through WhatsApp."
          />
          <div className="mt-10">
            <ConsultationEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
