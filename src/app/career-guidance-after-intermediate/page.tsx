import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Career Guidance After Intermediate / Class 12 in Chittoor",
  description:
    "Explore Engineering, Medical & Allied Health, Commerce & Management, Arts, Pure Sciences, Law, Design, and Professional Courses after Intermediate / Class 12 with Lakshmi Prasad K S.",
  path: "/career-guidance-after-intermediate",
  keywords: [
    "Career Guidance After Intermediate",
    "Career Guidance After 12th Chittoor",
    "Degree Selection After Class 12",
  ],
});

export default function CareerGuidanceAfterIntermediatePage() {
  return (
    <ServiceDetailTemplate
      path="/career-guidance-after-intermediate"
      breadcrumbTitle="Career Guidance After Intermediate"
      eyebrow="Post-12th Degree & Career Selection"
      heroTitle="Career Guidance After Intermediate / Class 12"
      heroDescription="Navigate undergraduate degrees, professional courses, entrance routes, and emerging interdisciplinary careers with clarity and personalised support."
      serviceJsonLdName="Career Guidance After Intermediate"
      serviceJsonLdDescription="Comprehensive post-12th career guidance covering Engineering, Medical & Allied Health Sciences, Commerce & Management, Arts & Humanities, Pure Sciences, Law, Design, and Professional Courses."
      overviewEyebrow="Navigating 10+2 Choices"
      overviewTitle="Turning Intermediate Results Into a Purposeful Degree Plan"
      overviewParagraphs={[
        "After Intermediate or Class 12, students face hundreds of degree combinations, specialization labels, and entrance test options. Selecting a course purely on trend or unfamiliar advice often leads to mismatched college years.",
        "Through Pick My Career, Lakshmi Prasad K S helps students compare career trajectories across traditional and modern disciplines—aligning academic background, aptitude, and personal interests with suitable undergraduate programmes.",
      ]}
      benefitsTitle="What You Gain From Post-12th Guidance"
      benefits={[
        "Structured comparison of degree pathways aligned with your 10+2 stream",
        "Clarity on primary career tracks and realistic backup options",
        "Awareness of emerging interdisciplinary degrees and skill combinations",
        "Alignment with competitive entrance timelines and college selection",
        "Confidence for both students and parents ahead of admissions",
      ]}
      focusEyebrow="Example Pathways After Intermediate / Class 12"
      focusTitle="Major Undergraduate & Professional Tracks"
      focusDescription="Examples of key academic and professional pathways students can explore after completing Intermediate / Class 12."
      focusCards={[
        {
          title: "Engineering and Technology",
          description:
            "B.Tech / B.E. degrees across Computer Science, AI & Data, Electronics, Mechanical, Civil, and emerging tech fields.",
          iconName: "BrainCircuit",
        },
        {
          title: "Medical and Allied Health Sciences",
          description:
            "MBBS, BDS, AYUSH, Pharmacy, Nursing, Physiotherapy, Biotechnology, and Paramedical sciences.",
          iconName: "HeartHandshake",
        },
        {
          title: "Commerce and Management",
          description:
            "B.Com, BBA, BMS, Economics, Banking, Finance, Analytics, and Entrepreneurship pathways.",
          iconName: "Briefcase",
        },
        {
          title: "Arts and Humanities",
          description:
            "Psychology, English, History, Political Science, Sociology, Journalism, Mass Communication, and Liberal Arts.",
          iconName: "BookOpenCheck",
        },
        {
          title: "Pure Sciences",
          description:
            "B.Sc. and Integrated M.Sc. tracks in Physics, Chemistry, Mathematics, Life Sciences, Research, and Teaching.",
          iconName: "Atom",
        },
        {
          title: "Law, Design & Professional Courses",
          description:
            "5-year Integrated Law (BA LLB / BBA LLB), Architecture, Design & Creative Careers, CA, CMA, and CS.",
          iconName: "GraduationCap",
        },
      ]}
      faqsTitle="Questions About Decisions After Intermediate"
      faqs={[
        {
          question: "What if I want to switch fields after Class 12 Science or Commerce?",
          answer:
            "Many undergraduate degrees—such as Management, Law, Design, Liberal Arts, and certain Commerce or Computer Applications programmes—are open across streams. Career counselling helps identify eligible transition paths.",
        },
        {
          question: "How do I balance entrance exam preparation with backup college options?",
          answer:
            "We help you map a Plan A and Plan B covering both national/state entrance exams and direct merit-based degree programmes so you never feel stuck after results.",
        },
        {
          question: "Can you also help shortlist colleges and courses?",
          answer:
            "Yes. Our College & Course Selection Guidance service pairs naturally with post-Intermediate counselling to evaluate suitable institutions and specializations.",
        },
      ]}
      defaultEnquiryService="Career Guidance After Intermediate"
      whatsappContext="Career Guidance After Intermediate / Class 12"
      relatedLinks={[
        { label: "Competitive Exam Guidance", href: "/competitive-exam-guidance" },
        { label: "College & Course Selection", href: "/college-course-guidance" },
      ]}
    />
  );
}
