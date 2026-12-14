import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { CompassLogo } from "@/components/ui/CompassLogo";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Certifications", href: "/certifications" },
    { label: "Workshops & Training", href: "/workshops" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];

  const serviceLinks = [
    { label: "Guidance After 10th", href: "/career-guidance-after-10th" },
    { label: "Guidance After Intermediate", href: "/career-guidance-after-intermediate" },
    { label: "Psychometric Assessment", href: "/psychometric-assessment" },
    { label: "Career Counselling", href: "/career-counselling" },
    { label: "Competitive Exam Guidance", href: "/competitive-exam-guidance" },
    { label: "College & Course Selection", href: "/college-course-guidance" },
    { label: "All Career Services", href: "/services" },
  ];

  return (
    <footer className="bg-navy pb-20 text-white md:pb-0">
      <div className="border-t-4 border-gold/90">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1 */}
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <CompassLogo variant="light" />
              </Link>
              <p className="font-heading text-base font-semibold text-gold-light">
                {SITE_CONFIG.taglines.primary}
              </p>
              <p className="text-sm leading-relaxed text-slate-300">
                {SITE_CONFIG.businessCategory} led by{" "}
                <span className="font-medium text-white">
                  {SITE_CONFIG.consultantName}
                </span>{" "}
                ({SITE_CONFIG.qualifications}) — supported by{" "}
                {SITE_CONFIG.supportingBrand}.
              </p>
              <p className="text-xs font-medium text-slate-300">
                {SITE_CONFIG.taglines.secondary}
              </p>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
                Career Services
              </h3>
              <ul className="mt-4 space-y-2.5">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
                Contact &amp; Connect
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.location}</span>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
                  </a>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.platform} ${social.displayHandle}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-gold/60 hover:bg-white/10 hover:text-white"
                  >
                    {social.platform === "Instagram" ? (
                      <InstagramIcon className="h-4 w-4 text-gold" />
                    ) : (
                      <YoutubeIcon className="h-4 w-4 text-gold" />
                    )}
                    <span>{social.displayHandle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-xs text-slate-300 sm:flex-row">
            <p>
              &copy; {SITE_CONFIG.brandName} ({SITE_CONFIG.supportingBrand}).
              All Rights Reserved.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-gold"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-white/30">
                |
              </span>
              <Link
                href="/terms-and-conditions"
                className="transition-colors hover:text-gold"
              >
                Terms and Conditions
              </Link>
            </div>
            <p className="text-slate-300">{SITE_CONFIG.developerCredit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
