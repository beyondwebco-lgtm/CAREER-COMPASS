import type { Metadata } from "next";
import {
  CheckCircle2,
  Compass,
  FileCheck2,
  GraduationCap,
  MessageCircle,
  MessageCircleHeart,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Career Counselling & Planning in Chittoor",
  description:
    "Personalized career counselling, career planning, course and college guidance, and admissions support by Certified Career Consultant Lakshmi Prasad K S in Chittoor.",
  path: "/career-counselling",
  keywords: [
    "Career Counselling in Chittoor",
    "Career Planning for Students",
    "Course and College Guidance",
  ],
});

const COUNSELLING_PILLARS = [
  {
    id: "one-on-one",
    title: "Personalized Career Counselling",
    icon: MessageCircleHeart,
    description:
      "Individual sessions tailored to your educational background, interests, strengths, and career goals—helping students and professionals move forward with clarity.",
    points: [
      "Detailed discussion of academic strengths and interests",
      "Supportive, parent-inclusive consultation sessions",
      "Clear comparison of realistic career directions",
    ],
  },
  {
    id: "career-planning",
    title: "Career Planning & Roadmap",
    icon: Compass,
    description:
      "Turn career curiosity into an actionable short-term and long-term plan covering subject choices, skill building, and career milestones.",
    points: [
      "Step-by-step academic and career roadmap",
      "Identifying transferable skills for working professionals",
      "Balanced shortlisting of primary and backup pathways",
    ],
  },
  {
    id: "course-college",
    title: "Course & College Guidance",
    icon: GraduationCap,
    description:
      "Explore academic streams after Class 10 and Class 12, undergraduate and postgraduate degrees, and suitable college options across India.",
    points: [
      "Stream guidance after 10th (MPC, BiPC, MEC, CEC, Humanities)",
      "Undergraduate & postgraduate specialization clarity",
      "Understanding course structures and career relevance",
    ],
  },
  {
    id: "admissions",
    title: "Admissions & Academic Support",
    icon: FileCheck2,
    description:
      "Practical guidance on admission processes, eligibility requirements, entrance pathways, and educational opportunities.",
    points: [
      "Overview of admission timelines and eligibility norms",
      "Structured academic shortlisting guidance",
      "Scholarship awareness and educational updates",
    ],
  },
];

export default function CareerCounsellingPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Career Counselling", path: "/career-counselling" },
        ])}
      />
      <JsonLd
        data={getServiceJsonLd(
          "Personalized Career Counselling",
          "One-on-one career counselling, career planning, and course & college guidance in Chittoor, Andhra Pradesh.",
          "/career-counselling"
        )}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Career Counselling" },
        ]}
        eyebrow="Personalized Guidance"
        title="Career Counselling, Planning & Course Guidance"
        description="Make confident academic and career decisions with one-on-one guidance designed for students, parents, and working professionals."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={buildQuickWhatsAppUrl("Personalized Career Counselling")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-light"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Enquire via WhatsApp
          </a>
          <a
            href="#counselling-form"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Book Consultation
          </a>
        </div>
      </PageHero>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Cover"
            title="Focused Guidance for Every Educational & Career Choice"
            description="From Class 10 stream selection to college applications and mid-career planning, every session is tailored to the individual."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {COUNSELLING_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  id={pillar.id}
                  key={pillar.id}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-heading text-2xl font-bold text-navy">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {pillar.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {pillar.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="counselling-form"
        className="scroll-mt-20 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Consultation Enquiry"
            title="Schedule Your Career Counselling Enquiry"
            description="Share your background and goals below to send a formatted consultation enquiry directly on WhatsApp."
          />
          <div className="mt-10">
            <ConsultationEnquiryForm defaultService="Personalised Career Counselling" />
          </div>
        </div>
      </section>
    </>
  );
}
