import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { DynamicIcon } from "@/components/ui/IconMapper";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-slate-300">
      <DynamicIcon
        name={service.iconName}
        className="h-5 w-5 text-royal"
      />

      <h3 className="mt-4 font-heading text-base font-bold text-navy sm:text-lg">
        {service.title}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {service.shortDescription}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
        <Link
          href={service.learnMoreHref}
          className="inline-flex items-center gap-1 text-xs font-semibold text-royal transition-colors hover:text-navy sm:text-sm"
        >
          <span>
            Learn More
            <span className="sr-only"> about {service.title}</span>
          </span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <a
          href={buildQuickWhatsAppUrl(service.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors hover:text-royal"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
          Enquire
        </a>
      </div>
    </article>
  );
}
