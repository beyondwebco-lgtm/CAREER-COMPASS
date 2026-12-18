import React from "react";
import { BreadcrumbNav, type BreadcrumbItem } from "@/components/ui/BreadcrumbNav";

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="bg-navy py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={breadcrumbs} theme="dark" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
          {eyebrow}
        </p>
        <h1 className="mt-2.5 max-w-3xl font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
