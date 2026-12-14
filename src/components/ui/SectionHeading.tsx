import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left"}`}
    >
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] ${
            isDark ? "text-gold" : "text-royal"
          }`}
        >
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-gold" : "bg-gold"
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2.5 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
