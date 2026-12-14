import type { Metadata } from "next";
import {
  BrainCircuit,
  Compass,
  Lightbulb,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ConsultationEnquiryForm } from "@/components/forms/ConsultationEnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PSYCHOMETRIC_FAQS } from "@/data/faqs";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata({
  title: "Psychometric Assessment in Chittoor",
  description:
    "Explore interests, aptitude, personality, and strengths through structured psychometric assessments and career counselling with Lakshmi Prasad K S in Chittoor.",
  path: "/psychometric-assessment",
  keywords: [
    "Psychometric Assessment in Chittoor",
    "Career Aptitude Test Chittoor",
    "Student Interest Assessment Andhra Pradesh",
  ],
});

const DIMENSIONS = [
  {
    title: "Interests & Preferences",
    description:
      "Identify the subjects, work environments, and activities that naturally engage your curiosity and long-term motivation.",
    icon: Sparkles,
  },
  {
    title: "Aptitude & Reasoning",
    description:
      "Understand natural strengths across analytical, verbal, numerical, spatial, and problem-solving patterns.",
    icon: BrainCircuit,
  },
  {
    title: "Personality & Work Style",
    description:
      "Explore how you collaborate, communicate, handle challenges, and thrive in different learning or career settings.",
    icon: Lightbulb,
  },
  {
    title: "Core Strengths Alignment",
    description:
      "Connect self-awareness with realistic academic streams, courses, and career families during counselling.",
    icon: Target,
  },
];

const WHO_CAN_BENEFIT = [
  {
    group: "Class 8 – 10 Students",
    detail:
      "Clarify subject inclinations before choosing Science, Commerce, Humanities, or vocational streams.",
  },
  {
    group: "Class 11 – 12 Students",
    detail:
      "Compare undergraduate degree directions, entrance paths, and specialization options objectively.",
  },
  {
    group: "College Students & Graduates",
    detail:
      "Evaluate postgraduate specializations, career tracks, or emerging interdisciplinary fields.",
  },
  {
    group: "Working Professionals",
    detail:
      "Reflect on transferable strengths and explore career development or transition options.",
  },
];

const ENQUIRY_STEPS = [
  {
    step: "01",
    title: "Send a WhatsApp Enquiry",
    text: "Submit your details below or message +91 98851 30286 on WhatsApp to enquire about an assessment.",
  },
  {
    step: "02",
    title: "Guided Orientation",
    text: "Lakshmi Prasad K S understands the learner's stage and shares instructions for completing the assessment.",
  },
  {
    step: "03",
    title: "Counselling Discussion",
    text: "Review the assessment insights together in a structured session to explore suitable educational and career pathways.",
  },
];

export default function PsychometricAssessmentPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Psychometric Assessment", path: "/psychometric-assessment" },
        ])}
      />
      <JsonLd
        data={getServiceJsonLd(
          "Psychometric Assessment",
          "Structured psychometric assessment and post-assessment career counselling for students and professionals in Chittoor, Andhra Pradesh.",
          "/psychometric-assessment"
        )}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Psychometric Assessment" },
        ]}
        eyebrow="Assessment & Self-Discovery"
        title="Psychometric Assessment for Informed Career Decisions"
        description="Gain structured, objective insights into your interests, aptitude, personality, and strengths—paired with personalized career counselling."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={buildQuickWhatsAppUrl("Psychometric Assessment Booking")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-light"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Book Assessment via WhatsApp
          </a>
          <a
            href="#assessment-enquiry"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Enquiry Form
          </a>
        </div>
      </PageHero>

      {/* What is it & How it supports career planning */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Understanding Assessments"
                title="What Is a Psychometric Assessment?"
                align="left"
              />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  A psychometric assessment is a structured, scientifically
                  designed evaluation tool used to understand an individual&apos;s
                  career interests, natural aptitudes, personality traits, and
                  preferred ways of learning or working.
                </p>
                <p>
                  Rather than relying on guesswork, marks alone, or peer
                  pressure, psychometric assessments help learners and parents
                  start career conversations with clear, structured observations
                  about personal strengths.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-navy">
                    How It Supports Career Planning
                  </h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-royal" />
                    <span>
                      Highlights patterns across interests and abilities that
                      may not be obvious from school grades alone.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-royal" />
                    <span>
                      Reduces confusion when comparing academic streams,
                      undergraduate courses, and career families.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-royal" />
                    <span>
                      Gives parents and students a neutral, constructive
                      framework for making decisions together.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4 Assessment Dimensions */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Key Areas Explored"
              title="Interests, Aptitude, Personality & Strengths"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DIMENSIONS.map((dim) => {
                const Icon = dim.icon;
                return (
                  <div
                    key={dim.title}
                    className="rounded-2xl border border-slate-200 bg-surface/60 p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                      {dim.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {dim.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Important Guidance Notice */}
          <div className="mt-12 flex items-start gap-4 rounded-2xl border border-gold/40 bg-amber-50/70 p-6 text-sm leading-relaxed text-navy">
            <ShieldAlert
              className="mt-0.5 h-6 w-6 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-heading text-base font-bold text-navy">
                Important Guidance Note
              </p>
              <p className="mt-1 text-ink/90">
                Psychometric assessment results are structured guidance tools
                designed to support self-awareness and career exploration. They
                do not determine or guarantee academic admissions, employment,
                or career success; thoughtful counselling, personal interest,
                and sustained effort remain essential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Benefit & Booking Steps */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Who Can Benefit"
                title="Suitable Across Academic & Career Stages"
                align="left"
              />
              <div className="mt-8 space-y-4">
                {WHO_CAN_BENEFIT.map((item) => (
                  <div
                    key={item.group}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy">
                        {item.group}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Enquiry Process"
                title="How Assessment Booking Works"
                align="left"
              />
              <div className="mt-8 space-y-4">
                {ENQUIRY_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-heading text-sm font-extrabold text-gold">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment FAQs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Assessment FAQs"
            title="Questions About Psychometric Assessments"
          />
          <div className="mt-10">
            <FaqAccordion items={PSYCHOMETRIC_FAQS} />
          </div>
        </div>
      </section>

      {/* WhatsApp Booking Form */}
      <section
        id="assessment-enquiry"
        className="scroll-mt-20 bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Book Via WhatsApp"
            title="Enquire for a Psychometric Assessment"
            description="Complete the form below to open a pre-filled WhatsApp enquiry with Pick My Career."
          />
          <div className="mt-10">
            <ConsultationEnquiryForm defaultService="Psychometric Career Assessment" />
          </div>
        </div>
      </section>
    </>
  );
}
