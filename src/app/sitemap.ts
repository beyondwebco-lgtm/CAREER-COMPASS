import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/career-guidance-after-10th",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/career-guidance-after-intermediate",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/psychometric-assessment",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/career-counselling",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/competitive-exam-guidance",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/college-course-guidance",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/scholarships",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/personality-development",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/parent-awareness",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/motivational-speaking",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/workshops",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/certifications",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    { path: "/gallery", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/terms-and-conditions",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const lastModified = new Date("2026-12-14T00:00:00.000Z");

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
