import type { Metadata } from "next";
import { Atom, CheckCircle2, Flame, Mic, Sparkles, Users } from "lucide-react";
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
  title: "Motivational Speaking & Science Career Awareness in Chittoor",
  description:
    "Invite Motivational Speaker and IMPACT Certified Trainer Lakshmi Prasad K S for student motivation sessions, science awareness programs, and parent talks in Chittoor and Andhra Pradesh.",
  path: "/motivational-speaking",
  keywords: [
    "Motivational Speaker in Chittoor",
    "Student Motivational Sessions Andhra Pradesh",
    "Science Career Awareness Programs",
  ],
});

const SPEAKING_TOPICS = [
  {
    title: "Student Confidence & Positive Mindset",
    description:
      "Helping students overcome self-doubt, manage academic pressure, and approach learning with enthusiasm.",
    icon: Flame,
  },
  {
    title: "Goal Clarity & Purposeful Habits",
    description:
      "Practical frameworks for setting realistic academic goals, building daily consistency, and taking ownership.",
    icon: Sparkles,
  },
  {
    title: "Science & Career Awareness",
    description:
      "Connecting school science concepts with exciting STEM, research, healthcare, and technology career avenues.",
    icon: Atom,
  },
  {
    title: "Parent & Community Inspiration",
    description:
      "Encouraging supportive communication at home so students feel guided rather than pressured.",
    icon: Users,
  },
];

export default function MotivationalSpeakingPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Motivational Speaking", path: "/motivational-speaking" },
        ])}
      />
      <JsonLd
        data={getServiceJsonLd(
          "Motivational Speaking and Science Awareness",
          "Inspiring motivational talks, confidence-building sessions, and science career awareness programs led by Lakshmi Prasad K S.",
          "/motivational-speaking"
        )}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Motivational Speaking" },
        ]}
        eyebrow="Inspiring Minds. Empowering Futures."
        title="Motivational Speaking & Science Career Awareness"
        description="High-impact, relatable sessions for schools, colleges, youth forums, and parent communities—delivered by IMPACT Certified Trainer & Motivational Speaker Lakshmi Prasad K S."
      >
        <a
          href="#invite-speaker"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-light"
        >
          <Mic className="h-5 w-5" aria-hidden="true" />
          Invite Lakshmi Prasad for a Session
        </a>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Keynote Themes"
            title="Sessions That Spark Curiosity & Action"
            description="Every talk combines relatable storytelling, educational perspective, and practical takeaways tailored to the audience."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SPEAKING_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.title}
                  id={topic.title.includes("Science") ? "science-awareness" : undefined}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-surface/60 p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-heading text-xl font-bold text-navy">
                    {topic.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-navy p-7 text-white sm:p-10">
            <h3 className="font-heading text-2xl font-bold">
              Ideal Occasions &amp; Audiences
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "School Annual & Career Days",
                "Junior & Degree College Orientations",
                "Board Exam Readiness Programs",
                "National Science Day Celebrations",
                "Parent-Teacher Awareness Meets",
                "Youth Leadership & Skill Seminars",
              ].map((occasion) => (
                <li
                  key={occasion}
                  className="flex items-center gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{occasion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="invite-speaker"
        className="scroll-mt-20 bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Speaker Invitation"
            title="Invite Lakshmi Prasad for a Motivational Session"
            description="Share your event details below to send an institutional invitation directly via WhatsApp."
          />
          <div className="mt-10">
            <WorkshopEnquiryForm defaultSessionType="Student Motivational Session" />
          </div>
        </div>
      </section>
    </>
  );
}
