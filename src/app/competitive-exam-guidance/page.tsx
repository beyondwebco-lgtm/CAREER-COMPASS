import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Competitive Exam Guidance in Chittoor",
  description:
    "Understand relevant competitive examinations, eligibility requirements, educational pathways, and structured preparation strategies with Lakshmi Prasad K S in Chittoor.",
  path: "/competitive-exam-guidance",
  keywords: [
    "Competitive Exam Guidance Chittoor",
    "Entrance Exam Counselling Andhra Pradesh",
    "JEE NEET EAPCET CLAT Guidance",
  ],
});

export default function CompetitiveExamGuidancePage() {
  return (
    <ServiceDetailTemplate
      path="/competitive-exam-guidance"
      breadcrumbTitle="Competitive Exam Guidance"
      eyebrow="Entrance & Exam Readiness"
      heroTitle="Competitive Exam Guidance"
      heroDescription="Understand relevant competitive examinations, eligibility requirements, academic stream alignment, and structured planning so you prepare with focus and realistic clarity."
      serviceJsonLdName="Competitive Exam Guidance"
      serviceJsonLdDescription="Guidance on competitive and entrance examinations, eligibility rules, educational pathways, and structured preparation planning in Chittoor."
      overviewEyebrow="Clarity Before Preparation"
      overviewTitle="Choose the Right Exams Instead of Chasing Every Notification"
      overviewParagraphs={[
        "Students often register for multiple entrance tests without understanding how exam syllabi, eligibility norms, and career goals connect. Clear guidance prevents scattered effort and exam burnout.",
        "Through Pick My Career, Lakshmi Prasad K S helps learners understand which examinations genuinely align with their chosen degree pathways, how to plan timelines realistically, and what parallel options exist.",
      ]}
      benefitsTitle="How Exam Guidance Supports Students"
      benefits={[
        "Understand exam eligibility, age/subject criteria, and academic prerequisites",
        "Map entrance exams to Engineering, Medical, Law, Management, Design, and Central Universities",
        "Plan board exam balance alongside competitive exam preparation",
        "Build calm, structured study routines and realistic backup pathways",
      ]}
      focusEyebrow="Key Examination Areas"
      focusTitle="Major Entrance & Competitive Pathways"
      focusDescription="Examples of competitive examination domains covered during career planning discussions."
      focusCards={[
        {
          title: "Engineering & Architecture Entrances",
          description:
            "Understanding JEE Main/Advanced, state engineering CETs (such as AP EAPCET), and architecture entrance pathways.",
          iconName: "BrainCircuit",
        },
        {
          title: "Medical & Allied Health Entrances",
          description:
            "Clarity on NEET-UG eligibility, allied health science admissions, and pharmacy/agriculture routes.",
          iconName: "HeartHandshake",
        },
        {
          title: "Central Universities & Integrated Degrees",
          description:
            "Awareness of CUET-UG, Integrated M.Sc. science entrances, and multidisciplinary university admissions.",
          iconName: "School",
        },
        {
          title: "Law, Management & Design Tests",
          description:
            "Exploring CLAT, IPM/BBA entrance tests, NIFT/NID/UCEED design tracks, and eligibility norms.",
          iconName: "Trophy",
        },
        {
          title: "Scholarships & Olympiad Pathways",
          description:
            "Identifying academic talent tests, science/math olympiads, and merit-linked educational opportunities.",
          iconName: "Award",
        },
        {
          title: "Graduate & Public Sector Awareness",
          description:
            "Overview of postgraduate entrance pathways and structured awareness for long-term competitive goals.",
          iconName: "Compass",
        },
      ]}
      faqsTitle="Questions About Competitive Exam Guidance"
      faqs={[
        {
          question: "Do you provide coaching classes for JEE or NEET?",
          answer:
            "Pick My Career is a career guidance and counselling consultancy—not a coaching institute. We guide students on selecting the right exams, understanding eligibility and pathways, managing focus, and building balanced academic plans.",
        },
        {
          question: "When should a student start planning for competitive exams?",
          answer:
            "Early awareness during Class 9–11 helps align subject strengths and study habits calmly without panic, though guidance is valuable at any stage before applications.",
        },
        {
          question: "Does exam guidance guarantee a rank or admission?",
          answer:
            "No. Guidance provides clarity, structure, and awareness; exam performance depends on the student's consistent preparation and official examination outcomes.",
        },
      ]}
      defaultEnquiryService="Competitive Exam Guidance"
      whatsappContext="Competitive Exam Guidance"
      relatedLinks={[
        { label: "Guidance After Intermediate", href: "/career-guidance-after-intermediate" },
        { label: "Personality & Motivation", href: "/personality-development" },
      ]}
    />
  );
}
