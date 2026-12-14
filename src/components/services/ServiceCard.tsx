import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/35 hover:shadow-xl hover:shadow-navy/10">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-royal transition-colors group-hover:bg-navy group-hover:text-gold">
        <DynamicIcon name={service.iconName} className="h-6 w-6" />
      </div>

      <h3 className="mt-5 font-heading text-xl font-bold text-navy">
        {service.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {service.shortDescription}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link
          href={service.learnMoreHref}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-royal transition-colors hover:text-navy"
        >
          <span>
            Learn More
            <span className="sr-only"> about {service.title}</span>
          </span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <a
          href={buildQuickWhatsAppUrl(service.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-royal"
        >
          <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          Enquire Now
        </a>
      </div>
    </article>
  );
}
