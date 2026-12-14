import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Career Guidance After 10th in Chittoor",
  description:
    "Confused about what to choose after Class 10? Explore Science, Commerce, Humanities, Polytechnic, Diploma, Vocational, and Skill-Based Education pathways with Lakshmi Prasad K S in Chittoor.",
  path: "/career-guidance-after-10th",
  keywords: [
    "Career Guidance After 10th",
    "Stream Selection After Class 10 Chittoor",
    "MPC BiPC MEC CEC Guidance",
  ],
});

export default function CareerGuidanceAfter10thPage() {
  return (
    <ServiceDetailTemplate
      path="/career-guidance-after-10th"
      breadcrumbTitle="Career Guidance After 10th"
      eyebrow="Post-10th Stream & Pathway Planning"
      heroTitle="Career Guidance After Class 10"
      heroDescription="Make an informed stream decision after SSC / Class 10 based on your interests, strengths, aptitude, and long-term career aspirations—rather than guesswork or peer pressure."
      serviceJsonLdName="Career Guidance After 10th"
      serviceJsonLdDescription="Structured stream selection and career guidance after Class 10 covering Science, Commerce, Humanities, Polytechnic, Vocational, and Skill-Based pathways."
      overviewEyebrow="Why Class 10 Matters"
      overviewTitle="Choosing the Right Foundation After Class 10"
      overviewParagraphs={[
        "Class 10 is the first major academic turning point where students move from a common syllabus to specialized streams and career tracks. Choosing a stream without understanding personal aptitude and subject demands can lead to unnecessary academic stress later.",
        "Through Pick My Career, Lakshmi Prasad K S works closely with both students and parents to evaluate strengths, study preferences, and career possibilities—so the transition into Intermediate, Diploma, or skill-based education starts with clarity.",
      ]}
      benefitsTitle="How Post-10th Guidance Helps"
      benefits={[
        "Compare MPC, BiPC, MEC, CEC, and Humanities objectively",
        "Explore Polytechnic, Diploma, ITI, and vocational routes alongside regular Intermediate",
        "Identify subject inclinations using psychometric assessment insights",
        "Understand future degree and competitive exam eligibility tied to each stream",
        "Include parents in calm, constructive decision-making",
      ]}
      focusEyebrow="Example Pathways After Class 10"
      focusTitle="Educational Streams & Options You Can Explore"
      focusDescription="Below are examples of academic, technical, and skill-oriented pathways available after Class 10."
      focusCards={[
        {
          title: "Science (MPC / BiPC)",
          description:
            "Ideal for learners inclined toward analytical problem-solving, physics, chemistry, mathematics, or life sciences.",
          points: [
            "Opens engineering, medical, allied health, pure sciences & research",
            "Supports technical & defense entrance pathways",
          ],
          iconName: "Atom",
        },
        {
          title: "Commerce (MEC / CEC)",
          description:
            "Suited for students interested in finance, accounting, economics, business management, and analytical commerce.",
          points: [
            "Pathway to B.Com, BBA, CA, CMA, CS, and finance careers",
            "Strong foundation for entrepreneurship and corporate roles",
          ],
          iconName: "Trophy",
        },
        {
          title: "Humanities & Arts",
          description:
            "Great for students drawn to social sciences, languages, psychology, history, public policy, and communication.",
          points: [
            "Leads to law, civil services preparation, journalism, design & teaching",
            "Encourages critical thinking and communication depth",
          ],
          iconName: "BookOpenCheck",
        },
        {
          title: "Polytechnic and Diploma Courses",
          description:
            "Practice-oriented 3-year technical diplomas offering early engineering and applied technology exposure.",
          points: [
            "Hands-on technical skill development",
            "Lateral-entry pathways to B.Tech or direct technical employment",
          ],
          iconName: "Compass",
        },
        {
          title: "Vocational Education",
          description:
            "Job-oriented intermediate vocational streams combining classroom learning with practical industry competencies.",
          points: [
            "Healthcare, IT, agriculture, and electronics tracks",
            "Balanced blend of applied training and academic progression",
          ],
          iconName: "Briefcase",
        },
        {
          title: "Skill-Based Education",
          description:
            "Structured certification and domain-skill programmes aligned with practical strengths and modern trades.",
          points: [
            "Focused employability and technical proficiency",
            "Supports self-employment or specialized careers",
          ],
          iconName: "Sparkles",
        },
      ]}
      faqsTitle="Questions About Decisions After Class 10"
      faqs={[
        {
          question: "Should I pick Science just because I scored good marks in Class 10?",
          answer:
            "High marks show strong effort, but genuine subject interest and aptitude matter equally for sustained motivation in Class 11–12. Career counselling helps verify whether Science, Commerce, Humanities, or technical routes fit your long-term goals.",
        },
        {
          question: "Is Polytechnic a good option after 10th?",
          answer:
            "Polytechnic diplomas suit students who prefer practical, hands-on engineering and applied technical training early on. Graduates can enter technical roles or pursue lateral entry into B.Tech programmes.",
        },
        {
          question: "Can a psychometric assessment help after Class 10?",
          answer:
            "Yes. A psychometric career assessment highlights patterns in your interests, reasoning strengths, and work preferences, making stream selection far clearer for both students and parents.",
        },
      ]}
      defaultEnquiryService="Career Guidance After 10th"
      whatsappContext="Career Guidance After 10th"
      relatedLinks={[
        { label: "Psychometric Career Assessment", href: "/psychometric-assessment" },
        { label: "Guidance After Intermediate", href: "/career-guidance-after-intermediate" },
      ]}
    />
  );
}
