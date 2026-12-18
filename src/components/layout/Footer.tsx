import React from "react";
import Link from "next/link";
import { CompassLogo } from "@/components/ui/CompassLogo";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Certifications", href: "/certifications" },
    { label: "Workshops", href: "/workshops" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="border-t border-slate-800 bg-navy pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          {/* Brand Summary */}
          <div className="max-w-sm space-y-2.5">
            <Link href="/" className="inline-block">
              <CompassLogo variant="light" />
            </Link>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {SITE_CONFIG.businessCategory} led by {SITE_CONFIG.consultantName} (
              {SITE_CONFIG.qualifications}) · {SITE_CONFIG.location}
            </p>
          </div>

          {/* Clean Links & Direct Contact */}
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <nav aria-label="Footer navigation">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                Pages
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-xs text-slate-300 sm:text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                Connect
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-300 sm:text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="transition-colors hover:text-gold"
                  >
                    Call: {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    WhatsApp: {SITE_CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-4 pt-1">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 transition-colors hover:text-gold"
                    >
                      {social.platform} ({social.displayHandle})
                    </a>
                  ))}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {SITE_CONFIG.brandName} ({SITE_CONFIG.supportingBrand}). All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/privacy-policy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <Link href="/terms-and-conditions" className="hover:text-gold">
              Terms and Conditions
            </Link>
          </div>
          <p>{SITE_CONFIG.developerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
