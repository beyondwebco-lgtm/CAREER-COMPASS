import type { Metadata } from "next";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const fullUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const defaultKeywords = [
    "Pick My Career",
    "Career Compass",
    "Career Counsellor in Chittoor",
    "Career Guidance in Chittoor",
    "Career Guidance After 10th",
    "Career Guidance After Intermediate",
    "Psychometric Career Assessment in Chittoor",
    "Competitive Exam Guidance Chittoor",
    "College and Course Selection Guidance",
    "Scholarship Guidance Chittoor",
    "Personality Development and Motivation",
    "Parent Awareness Programmes",
    "Career Counsellor in Andhra Pradesh",
    "Lakshmi Prasad K S",
  ];

  return {
    title,
    description,
    keywords: [...new Set([...keywords, ...defaultKeywords])],
    ...(SITE_CONFIG.hasConfirmedDomain
      ? {
          alternates: {
            canonical: fullUrl,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: SITE_CONFIG.brandName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/images/brand/og-share.webp",
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.taglines.primary}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/brand/og-share.webp"],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.consultantName,
    jobTitle: SITE_CONFIG.primaryDesignation,
    description:
      "Lakshmi Prasad K S (M.Sc. Physics, B.Ed.) is a Career Counsellor, Educator, Motivational Speaker, and Certified Trainer leading Pick My Career (supported by Career Compass) in Chittoor, Andhra Pradesh.",
    telephone: "+91-98851-30286",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chittoor",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    sameAs: SOCIAL_LINKS.map((s) => s.url),
    knowsAbout: [
      "Career Guidance After 10th",
      "Career Guidance After Intermediate",
      "Psychometric Career Assessment",
      "Personalised Career Counselling",
      "Competitive Exam Guidance",
      "College and Course Selection Guidance",
      "Scholarship Guidance",
      "Personality Development and Motivation",
      "Parent Awareness Programmes",
    ],
  };
}

export function getProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.supportingBrand,
    slogan: SITE_CONFIG.taglines.primary,
    description:
      "Career Guidance & Counselling led by Lakshmi Prasad K S in Chittoor, Andhra Pradesh: career guidance after 10th and Intermediate, psychometric career assessments, personalised counselling, competitive exam guidance, college selection, scholarships, personality development, and parent awareness programmes.",
    url: SITE_CONFIG.siteUrl,
    telephone: "+91-98851-30286",
    areaServed: [
      {
        "@type": "City",
        name: "Chittoor",
      },
      {
        "@type": "State",
        name: "Andhra Pradesh",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chittoor",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.consultantName,
    },
    sameAs: SOCIAL_LINKS.map((s) => s.url),
  };
}

export function getServiceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "ProfessionalService",
      name: SITE_CONFIG.brandName,
      telephone: "+91-98851-30286",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chittoor",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    },
    areaServed: "Chittoor, Andhra Pradesh, India",
    url: `${SITE_CONFIG.siteUrl}${path}`,
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
