import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Parent Awareness Programmes in Chittoor",
  description:
    "Helping parents understand their children's interests, strengths, and modern career aspirations to support calm, informed educational decisions with Lakshmi Prasad K S.",
  path: "/parent-awareness",
  keywords: [
    "Parent Awareness Programmes Chittoor",
    "Career Guidance for Parents Andhra Pradesh",
    "Supporting Student Career Choices",
  ],
});

export default function ParentAwarenessPage() {
  return (
    <ServiceDetailTemplate
      path="/parent-awareness"
      breadcrumbTitle="Parent Awareness Programmes"
      eyebrow="Partnering With Parents"
      heroTitle="Parent Awareness Programmes"
      heroDescription="Empowering parents to understand their children's unique abilities, interests, and modern career opportunities—turning anxiety into supportive, informed guidance."
      serviceJsonLdName="Parent Awareness Programmes"
      serviceJsonLdDescription="Parent counselling and institutional awareness sessions helping families understand student strengths and modern career options in Chittoor."
      overviewEyebrow="Family Alignment"
      overviewTitle="Why Informed Parents Build More Confident Students"
      overviewParagraphs={[
        "Every parent wants the very best for their child, yet rapidly evolving industries, new degree formats, and intense social comparison can make career conversations stressful at home.",
        "Through Pick My Career, Lakshmi Prasad K S conducts dedicated consultations and school parent-orientation programmes that equip families with objective insights—helping parents support their child's authentic strengths.",
      ]}
      benefitsTitle="What Parents Gain From These Programmes"
      benefits={[
        "Understand how interests, aptitude, and personality shape career satisfaction",
        "Gain awareness of diverse modern career options beyond narrow stereotypes",
        "Learn constructive ways to discuss academic expectations without pressure",
        "Interpret psychometric assessment insights collaboratively with your child",
      ]}
      focusEyebrow="Key Topics Covered"
      focusTitle="How We Support Parents & Schools"
      focusDescription="Focus areas in one-on-one parent consultations and school parent-awareness sessions."
      focusCards={[
        {
          title: "Recognising Individual Strengths",
          description:
            "Looking beyond marks alone to notice curiosity, aptitude, and natural learning patterns.",
          iconName: "BrainCircuit",
        },
        {
          title: "Modern Career Landscape",
          description:
            "Exploring emerging careers in technology, healthcare, design, law, management, and pure sciences.",
          iconName: "Compass",
        },
        {
          title: "Healthy Communication at Home",
          description:
            "Building trust so students share doubts and aspirations openly with parents.",
          iconName: "MessageCircleHeart",
        },
        {
          title: "Handling Academic Transitions",
          description:
            "Supporting calm decisions after Class 10 and Intermediate board milestones.",
          iconName: "GraduationCap",
        },
        {
          title: "Balanced Exam Expectations",
          description:
            "Encouraging consistent effort while maintaining emotional wellbeing and backup plans.",
          iconName: "HeartHandshake",
        },
        {
          title: "School Parent Orientation Meets",
          description:
            "Interactive group sessions hosted at schools and junior colleges for parent communities.",
          iconName: "Users",
        },
      ]}
      faqsTitle="Questions From Parents & Institutions"
      faqs={[
        {
          question: "Can parents join individual career counselling sessions with their child?",
          answer:
            "Yes. Parent participation is welcomed and encouraged so both parent and student leave with shared clarity.",
        },
        {
          question: "Can schools invite Lakshmi Prasad K S specifically for a parent awareness session?",
          answer:
            "Yes. Schools and colleges regularly organize parent orientation programmes around Class 8–12 academic decisions. You can enquire here or via the Workshops page.",
        },
        {
          question: "What if parent and student currently have different career preferences?",
          answer:
            "Structured counselling and psychometric insights provide neutral, respectful common ground to evaluate all options objectively.",
        },
      ]}
      defaultEnquiryService="Parent Awareness Programme"
      whatsappContext="Parent Awareness Programme"
      relatedLinks={[
        { label: "Workshops & Training", href: "/workshops" },
        { label: "Personalised Career Counselling", href: "/career-counselling" },
      ]}
    />
  );
}
