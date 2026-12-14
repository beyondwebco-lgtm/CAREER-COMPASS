import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Compass,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MissionVisionSection } from "@/components/home/MissionVisionSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "About Lakshmi Prasad K S — Career Counsellor in Chittoor",
  description:
    "Meet Lakshmi Prasad K S (M.Sc. Physics, B.Ed.), Career Counsellor, Educator, Motivational Speaker, and Certified Trainer leading Pick My Career (supported by Career Compass) in Chittoor.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About Pick My Career"
        title="Lakshmi Prasad K S"
        description="Career Counsellor | Educator | Motivational Speaker | Certified Trainer — helping students discover their strengths, identify their interests and make informed career decisions."
      />

      {/* Profile & Story */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-surface to-slate-100 pt-8 shadow-lg shadow-navy/5">
                <div className="flex justify-center px-6">
                  <Image
                    src="/images/consultant/lakshmi-prasad-portrait.webp"
                    alt="Lakshmi Prasad K S, Career Counsellor and Educator"
                    width={460}
                    height={511}
                    priority
                    className="h-auto w-full max-w-[350px] object-contain"
                  />
                </div>
                <div className="border-t border-slate-200 bg-white p-6">
                  <h2 className="font-heading text-xl font-extrabold text-navy">
                    {SITE_CONFIG.consultantName}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-royal">
                    {SITE_CONFIG.qualifications}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">
                    {SITE_CONFIG.primaryDesignation}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <MapPin className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                    {SITE_CONFIG.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Consultant Profile"
                title="Welcome to Pick My Career – Career Guidance & Counselling"
                align="left"
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  I am {SITE_CONFIG.consultantName}, an educator, career
                  counsellor, motivational speaker and certified trainer with a
                  strong passion for empowering students and guiding them
                  towards successful careers.
                </p>
                <p>
                  With extensive experience in education, teaching and student
                  mentoring, my mission is to help students discover their
                  strengths, identify their interests and make informed career
                  decisions.
                </p>
                <p>
                  Through Pick My Career (supported by Career Compass) and an
                  academic foundation in{" "}
                  <strong className="font-semibold text-navy">
                    {SITE_CONFIG.qualifications}
                  </strong>
                  , I aim to bridge the gap between students&apos; potential and
                  career opportunities by providing structured career guidance,
                  psychometric assessments, personalised counselling and
                  practical career information.
                </p>
              </div>

              {/* Designations List */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-surface p-6">
                <h3 className="font-heading text-base font-bold text-navy">
                  Professional Designations &amp; Credentials
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {SITE_CONFIG.designations.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy shadow-xs"
                    >
                      <Award className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Approach Pillars */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-4">
                  <Compass className="h-5 w-5 text-royal" aria-hidden="true" />
                  <h4 className="mt-2 font-heading text-sm font-bold text-navy">
                    Structured Discovery
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Combining assessment insights with personal context.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4">
                  <BookOpen className="h-5 w-5 text-royal" aria-hidden="true" />
                  <h4 className="mt-2 font-heading text-sm font-bold text-navy">
                    Educational Clarity
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Informed guidance across streams, courses, and colleges.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4">
                  <Sparkles className="h-5 w-5 text-royal" aria-hidden="true" />
                  <h4 className="mt-2 font-heading text-sm font-bold text-navy">
                    Motivational Support
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Encouraging confidence, focus, and steady growth.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/contact#consultation-form"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/certifications"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-royal hover:bg-surface"
                >
                  Inspect Certifications
                </Link>
                <a
                  href={buildQuickWhatsAppUrl("Consultation with Lakshmi Prasad K S")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MissionVisionSection />
    </>
  );
}
