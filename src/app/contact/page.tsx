import type { Metadata } from "next";
import {
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { PageHero } from "@/components/ui/PageHero";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Pick My Career — Chittoor, Andhra Pradesh",
  description:
    "Contact Lakshmi Prasad K S at Pick My Career (Career Compass) in Chittoor, Andhra Pradesh for career counselling, psychometric assessments, post-10th and Intermediate guidance, and workshops via call or WhatsApp (+91 98851 30286).",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Get in Touch"
        title="Contact Pick My Career"
        description="Reach out by phone, WhatsApp, or through the consultation enquiry form below to connect with Lakshmi Prasad K S."
      />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Contact Details Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-royal">
                  Consultancy Details
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy">
                  {SITE_CONFIG.brandName}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {SITE_CONFIG.businessCategory} · {SITE_CONFIG.supportingBrand}
                </p>
                <p className="mt-2 text-base font-semibold text-ink">
                  {SITE_CONFIG.consultantName}
                </p>
                <p className="text-sm font-medium text-royal">
                  {SITE_CONFIG.qualifications}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {SITE_CONFIG.primaryDesignation}
                </p>

                <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Location
                      </p>
                      <p className="mt-0.5 font-semibold text-navy">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Phone
                      </p>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="mt-0.5 inline-block font-semibold text-navy hover:text-royal"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#15803D]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        WhatsApp
                      </p>
                      <a
                        href={buildQuickWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-semibold text-navy hover:text-[#15803D]"
                      >
                        {SITE_CONFIG.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Primary Quick Action Buttons */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-royal"
                  >
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    Call Now
                  </a>
                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>

              {/* Social Links Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Social Profiles
                </h3>
                <div className="mt-4 space-y-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface/60 px-4 py-3 transition-colors hover:border-royal hover:bg-white"
                    >
                      <div className="flex items-center gap-3">
                        {social.platform === "Instagram" ? (
                          <InstagramIcon className="h-5 w-5 text-navy" />
                        ) : (
                          <YoutubeIcon className="h-5 w-5 text-[#B91C1C]" />
                        )}
                        <div>
                          <p className="text-sm font-bold text-navy">
                            {social.platform}
                          </p>
                          <p className="text-xs font-medium text-royal">
                            {social.displayHandle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Consultation Form Column */}
            <div id="consultation-form" className="scroll-mt-24 lg:col-span-7">
              <ConsultationEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
