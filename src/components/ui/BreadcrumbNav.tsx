import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbNav({
  items,
  theme = "dark",
}: {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}) {
  const textColor = theme === "dark" ? "text-slate-300" : "text-muted";
  const activeColor = theme === "dark" ? "text-gold" : "text-navy font-semibold";
  const hoverColor = theme === "dark" ? "hover:text-white" : "hover:text-royal";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${textColor}`}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              )}
              {isLast || !item.href ? (
                <span aria-current={isLast ? "page" : undefined} className={activeColor}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`transition-colors ${hoverColor}`}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
