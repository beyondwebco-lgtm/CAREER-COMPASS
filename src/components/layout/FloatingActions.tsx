"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const whatsappUrl = buildQuickWhatsAppUrl();

  return (
    <>
      {/* Desktop Floating Buttons (bottom-right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call ${SITE_CONFIG.brandName} at ${SITE_CONFIG.phoneDisplay}`}
          title={`Call ${SITE_CONFIG.phoneDisplay}`}
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-lg shadow-navy/15 transition-all hover:-translate-y-0.5 hover:border-royal hover:bg-royal hover:text-white"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with ${SITE_CONFIG.brandName}`}
          title="Enquire on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#15803D] text-white shadow-xl shadow-emerald-950/25 transition-all hover:-translate-y-0.5 hover:bg-[#166534]"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div
        role="region"
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 py-2 shadow-[0_-6px_24px_rgba(7,28,61,0.1)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-1.5 sm:gap-2">
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-surface px-1.5 py-2 text-[11px] font-semibold text-navy transition-colors active:bg-slate-200 min-[375px]:gap-1.5 min-[375px]:px-2 min-[375px]:text-xs"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-royal min-[375px]:h-4 min-[375px]:w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[#15803D] px-1.5 py-2 text-[11px] font-semibold text-white transition-colors active:bg-[#166534] min-[375px]:gap-1.5 min-[375px]:px-2 min-[375px]:text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 min-[375px]:h-4 min-[375px]:w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/contact#consultation-form"
            className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-navy px-1.5 py-2 text-[11px] font-semibold text-white transition-colors active:bg-royal min-[375px]:gap-1.5 min-[375px]:px-2 min-[375px]:text-xs"
          >
            <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-gold min-[375px]:h-4 min-[375px]:w-4" aria-hidden="true" />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </>
  );
}
