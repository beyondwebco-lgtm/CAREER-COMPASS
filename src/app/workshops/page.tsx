import type { Metadata } from "next";
import {
  Atom,
  BookOpen,
  Building2,
  Compass,
  Flame,
  GraduationCap,
  Presentation,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkshopEnquiryForm } from "@/components/forms/WorkshopEnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Educational Workshops & Training Programs in Andhra Pradesh",
  description:
    "Interactive school and college workshops, career awareness programs, teacher development workshops, and parent orientation sessions led by Lakshmi Prasad K S.",
  path: "/workshops",
  keywords: [
    "Educational Workshops in Andhra Pradesh",
    "School Career Awareness Programs Chittoor",
    "Teacher Training Workshop",
  ],
});

const WORKSHOP_MODULES = [
  {
    title: "Student Motivational Sessions",
    summary:
      "Encouraging self-belief, positive mindset, exam focus, and purposeful personal growth.",
    icon: Flame,
  },
  {
    title: "Career Awareness Programs",
    summary:
      "Helping students explore emerging fields, subject-to-career mapping, and higher education options.",
    icon: Compass,
  },
  {
    title: "School & College Workshops",
    summary:
      "Interactive group workshops tailored to high school, intermediate, and undergraduate cohorts.",
    icon: Building2,
  },
  {
    title: "Parent Awareness Sessions",
    summary:
      "Empowering parents to understand student aptitude, reduce comparison, and support informed choices.",
    icon: Users,
  },
  {
    title: "Science Awareness Programs",
    summary:
      "Bridging physics and foundational science concepts with curiosity-driven STEM career pathways.",
    icon: Atom,
  },
  {
    title: "Teacher Development Workshops",
    summary:
      "Focusing on effective teaching strategies, learner engagement, presentation skills, and classroom interaction.",
    icon: Presentation,
  },
  {
    title: "Confidence-Building Sessions",
    summary:
      "Helping learners strengthen communication, self-expression, and goal-oriented discipline.",
    icon: GraduationCap,
  },
  {
    title: "Educational Planning Discussions",
    summary:
      "Structured campus sessions on stream transitions, course selection, and academic preparation.",
    icon: BookOpen,
  },
];

export default function WorkshopsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workshops & Training", path: "/workshops" },
        ])}
      />
      <JsonLd
        data={getServiceJsonLd(
          "Educational Workshops and Training",
          "School and college career awareness workshops, teacher development programs, and parent orientation sessions in Chittoor and Andhra Pradesh.",
          "/workshops"
        )}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Workshops & Training" },
        ]}
        eyebrow="Schools, Colleges & Educators"
        title="Educational Workshops & Training Programs"
        description="Pick My Career & Career Compass aim to empower learners and educational communities through meaningful conversations, practical guidance and motivational learning experiences."
      >
        <a
          href="#invite-form"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-light"
        >
          Invite Lakshmi Prasad for a Session
        </a>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Workshop Modules"
            title="Programs Designed for Learners, Parents & Teachers"
            description="Every workshop can be customized to your institution's grade levels, academic calendar, and educational objectives."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKSHOP_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-surface/60 p-6 transition-all hover:border-royal/30 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-heading text-lg font-bold text-navy">
                    {mod.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {mod.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="invite-form"
        className="scroll-mt-20 bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Institution Enquiry"
            title="Invite Lakshmi Prasad for a Workshop or Session"
            description="Fill out the institutional request form below to send your workshop enquiry directly via WhatsApp."
          />
          <div className="mt-10">
            <WorkshopEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
