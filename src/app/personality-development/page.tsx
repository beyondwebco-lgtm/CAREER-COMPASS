import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Personality Development & Student Motivation in Chittoor",
  description:
    "Develop confidence, communication skills, positive thinking, goal-setting abilities, and personal growth with Educator & Motivational Speaker Lakshmi Prasad K S in Chittoor.",
  path: "/personality-development",
  keywords: [
    "Personality Development Chittoor",
    "Student Motivation Speaker Chittoor",
    "Communication and Goal Setting",
  ],
});

export default function PersonalityDevelopmentPage() {
  return (
    <ServiceDetailTemplate
      path="/personality-development"
      breadcrumbTitle="Personality Development"
      eyebrow="Confidence, Habits & Mindset"
      heroTitle="Personality Development and Motivation"
      heroDescription="Develop self-confidence, communication skills, positive thinking, goal-setting abilities, and purposeful habits for academic and personal growth."
      serviceJsonLdName="Personality Development and Motivation"
      serviceJsonLdDescription="Confidence building, communication skills, goal-setting, and motivational mentoring led by Lakshmi Prasad K S in Chittoor."
      overviewEyebrow="Beyond Textbooks"
      overviewTitle="Building the Mindset That Supports Long-Term Success"
      overviewParagraphs={[
        "Subject knowledge alone is rarely enough when students face stage presentations, interviews, competitive pressure, or major life transitions. Self-belief, clear communication, and consistent daily habits make a decisive difference.",
        "As an educator, motivational speaker, and IMPACT Certified Trainer, Lakshmi Prasad K S mentors students to overcome hesitation, strengthen positive thinking, and turn goals into steady action.",
      ]}
      benefitsTitle="Core Areas of Personal Growth"
      benefits={[
        "Overcome stage fear and communicate ideas with greater clarity",
        "Cultivate positive thinking and resilience during exam pressure",
        "Learn practical goal-setting, prioritization, and time habits",
        "Build self-discipline and personal responsibility toward studies",
      ]}
      focusEyebrow="Development Pillars"
      focusTitle="Skills & Habits We Strengthen"
      focusDescription="Practical focus areas designed for school, college, and early-career learners."
      focusCards={[
        {
          title: "Confidence & Self-Belief",
          description:
            "Recognising personal strengths and moving past self-doubt and unhealthy comparison.",
          iconName: "Sparkles",
        },
        {
          title: "Communication & Presentation",
          description:
            "Speaking clearly in classrooms, group discussions, seminars, and interviews.",
          iconName: "Mic",
        },
        {
          title: "Goal-Setting & Action Plans",
          description:
            "Breaking long-term ambitions into realistic weekly and daily academic habits.",
          iconName: "Target",
        },
        {
          title: "Positive Mindset & Resilience",
          description:
            "Handling setbacks constructively and maintaining steady motivation.",
          iconName: "HeartHandshake",
        },
        {
          title: "Focus & Time Management",
          description:
            "Reducing distractions and balancing school, college, and self-study effectively.",
          iconName: "ClipboardCheck",
        },
        {
          title: "Group & Campus Sessions",
          description:
            "Available both as individual mentoring enquiries and institutional motivational sessions.",
          iconName: "Presentation",
        },
      ]}
      faqsTitle="Questions About Personality Development"
      faqs={[
        {
          question: "Are personality development sessions available for both individuals and schools?",
          answer:
            "Yes. Students can enquire for individual mentoring, and schools or colleges can invite Lakshmi Prasad K S for group motivational and confidence-building workshops.",
        },
        {
          question: "How does motivation connect with career counselling?",
          answer:
            "Choosing the right career path is step one; having the confidence, communication skills, and daily discipline to pursue it is step two. Both work hand in hand.",
        },
        {
          question: "Can parents also attend or enquire on behalf of shy or hesitant students?",
          answer:
            "Yes. Parents frequently reach out to help their children build confidence and better academic habits.",
        },
      ]}
      defaultEnquiryService="Personality Development"
      whatsappContext="Personality Development and Motivation"
      relatedLinks={[
        { label: "Motivational Speaking", href: "/motivational-speaking" },
        { label: "Workshops & Training", href: "/workshops" },
      ]}
    />
  );
}
