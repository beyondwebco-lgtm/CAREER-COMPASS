import React from "react";
import { SITE_CONFIG } from "@/data/site";

interface CompassLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  brandFirst?: string;
  brandAccent?: string;
  className?: string;
}

export function CompassMark({
  variant = "dark",
  size = 40,
}: {
  variant?: "dark" | "light";
  size?: number;
}) {
  const ringStroke = variant === "light" ? "#F4B942" : "#071C3D";
  const innerStroke = variant === "light" ? "#60A5FA" : "#1649A3";
  const southFill = variant === "light" ? "#FFFFFF" : "#1649A3";
  const centerFill = "#071C3D";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="32" cy="32" r="27" stroke={ringStroke} strokeWidth="3.2" />
      <circle
        cx="32"
        cy="32"
        r="20.5"
        stroke={innerStroke}
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <path
        d="M32 7v4.5M32 52.5V57M7 32h4.5M52.5 32H57"
        stroke={ringStroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <polygon points="32,13.5 38,32 32,29 26,32" fill="#F4B942" />
      <polygon points="32,50.5 38,32 32,35 26,32" fill={southFill} />
      <circle
        cx="32"
        cy="32"
        r="3.4"
        fill={centerFill}
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function CompassLogo({
  variant = "dark",
  showTagline = false,
  brandFirst = SITE_CONFIG.brandShortFirst,
  brandAccent = SITE_CONFIG.brandShortAccent,
  className = "",
}: CompassLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-navy";
  const subtitleColor =
    variant === "light" ? "text-gold-light" : "text-muted";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <CompassMark variant={variant} size={34} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[15px] font-extrabold tracking-tight sm:text-lg xl:text-xl ${titleColor}`}
        >
          {brandFirst}{" "}
          <span className={variant === "light" ? "text-gold" : "text-royal"}>
            {brandAccent}
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.1em] sm:block lg:hidden xl:block ${subtitleColor}`}
          >
            {SITE_CONFIG.businessCategory}
          </span>
        )}
      </span>
    </span>
  );
}
