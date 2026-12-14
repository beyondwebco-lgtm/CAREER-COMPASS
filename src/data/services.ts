export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName:
    | "BrainCircuit"
    | "MessageCircleHeart"
    | "Compass"
    | "GraduationCap"
    | "FileCheck2"
    | "BellRing"
    | "Mic"
    | "Atom"
    | "Presentation"
    | "Trophy"
    | "School"
    | "Sparkles"
    | "Users";
  learnMoreHref: string;
  enquiryServiceValue: string;
  highlights: string[];
}

// 8 Primary Service Offerings
export const SERVICES: ServiceItem[] = [
  {
    id: "career-guidance-after-10th-intermediate",
    title: "Career Guidance After 10th & Intermediate",
    shortDescription:
      "Explore suitable academic streams, courses and career opportunities based on students' interests, strengths and aspirations.",
    longDescription:
      "Structured stream and post-10+2 decision support that helps students evaluate Science, Commerce, Humanities, Polytechnic, Vocational, and degree pathways with clarity.",
    iconName: "Compass",
    learnMoreHref: "/career-guidance-after-10th",
    enquiryServiceValue: "Career Guidance After 10th",
    highlights: [
      "Stream selection after Class 10 (MPC, BiPC, MEC, CEC, Humanities)",
      "Post-Intermediate degree & career mapping",
      "Vocational, diploma & skill-based alternatives",
    ],
  },
  {
    id: "psychometric-career-assessment",
    title: "Psychometric Career Assessment",
    shortDescription:
      "Discover individual interests, aptitude, personality and strengths through structured career assessments.",
    longDescription:
      "Structured psychometric assessments help students and professionals gain objective clarity on their interests, aptitudes, personality preferences, and natural strengths.",
    iconName: "BrainCircuit",
    learnMoreHref: "/psychometric-assessment",
    enquiryServiceValue: "Psychometric Career Assessment",
    highlights: [
      "Interest & aptitude exploration",
      "Personality & strength insights",
      "Post-assessment counselling discussion",
    ],
  },
  {
    id: "personalised-career-counselling",
    title: "Personalised Career Counselling",
    shortDescription:
      "Receive individual career guidance based on academic background, abilities, interests and future aspirations.",
    longDescription:
      "One-on-one consultation tailored to your academic background, strengths, family context, and career ambitions so you can move ahead with confidence.",
    iconName: "MessageCircleHeart",
    learnMoreHref: "/career-counselling",
    enquiryServiceValue: "Personalised Career Counselling",
    highlights: [
      "Individual one-on-one sessions",
      "Parent-inclusive discussions available",
      "Actionable career roadmap planning",
    ],
  },
  {
    id: "competitive-exam-guidance",
    title: "Competitive Exam Guidance",
    shortDescription:
      "Understand relevant competitive examinations, eligibility requirements, educational pathways and preparation opportunities.",
    longDescription:
      "Navigate entrance and competitive exam landscapes—eligibility norms, timelines, stream alignment, and structured planning across engineering, medical, law, management, and public-sector routes.",
    iconName: "Trophy",
    learnMoreHref: "/competitive-exam-guidance",
    enquiryServiceValue: "Competitive Exam Guidance",
    highlights: [
      "Exam eligibility & pathway clarity",
      "Balanced primary & backup exam strategy",
      "Academic stream to exam alignment",
    ],
  },
  {
    id: "college-course-selection-guidance",
    title: "College & Course Selection Guidance",
    shortDescription:
      "Explore suitable colleges, academic programmes, professional courses and higher education opportunities.",
    longDescription:
      "Evaluate undergraduate and postgraduate degrees, emerging specializations, and college criteria objectively to make confident higher-education choices.",
    iconName: "School",
    learnMoreHref: "/college-course-guidance",
    enquiryServiceValue: "College & Course Selection",
    highlights: [
      "Degree & specialization comparison",
      "Shortlisting colleges by academic fit",
      "Admissions process awareness",
    ],
  },
  {
    id: "scholarship-educational-opportunities",
    title: "Scholarship and Educational Opportunities",
    shortDescription:
      "Receive guidance on relevant scholarships, educational opportunities and eligibility requirements.",
    longDescription:
      "Stay aware of merit-based, means-based, institutional, and government scholarship schemes along with eligibility criteria and documentation readiness.",
    iconName: "BellRing",
    learnMoreHref: "/scholarships",
    enquiryServiceValue: "Scholarship Guidance",
    highlights: [
      "Scholarship awareness & eligibility overview",
      "Educational opportunity updates",
      "Application readiness guidance",
    ],
  },
  {
    id: "personality-development-motivation",
    title: "Personality Development and Motivation",
    shortDescription:
      "Develop confidence, communication skills, positive thinking, goal-setting abilities and personal growth.",
    longDescription:
      "Build self-belief, communication fluency, goal-setting discipline, and resilient study habits for academic and personal success.",
    iconName: "Sparkles",
    learnMoreHref: "/personality-development",
    enquiryServiceValue: "Personality Development",
    highlights: [
      "Confidence & stage communication",
      "Positive mindset & goal-setting",
      "Study focus & time habits",
    ],
  },
  {
    id: "parent-awareness-programmes",
    title: "Parent Awareness Programmes",
    shortDescription:
      "Help parents understand their children's interests, strengths and career aspirations to support informed educational decisions.",
    longDescription:
      "Interactive guidance sessions and consultations designed to help parents understand modern career landscapes, recognize student strengths, and support calm decision-making.",
    iconName: "Users",
    learnMoreHref: "/parent-awareness",
    enquiryServiceValue: "Parent Awareness Programme",
    highlights: [
      "Understanding child aptitude & interests",
      "Awareness of modern & emerging careers",
      "Constructive parent-student alignment",
    ],
  },
];

// Retained Secondary & Institutional Services
export const SECONDARY_SERVICES: ServiceItem[] = [
  {
    id: "admissions-support",
    title: "Admissions Support",
    shortDescription:
      "Receive guidance on admission processes, educational requirements and suitable academic opportunities.",
    longDescription:
      "Understand eligibility criteria, counselling rounds, documentation readiness, and application timelines so students and parents stay organized during admissions.",
    iconName: "FileCheck2",
    learnMoreHref: "/college-course-guidance",
    enquiryServiceValue: "College & Course Selection",
    highlights: [
      "Eligibility & pathway awareness",
      "Application process guidance",
      "Informed academic shortlisting",
    ],
  },
  {
    id: "motivational-speaking",
    title: "Motivational Speaking",
    shortDescription:
      "Inspiring sessions designed to encourage confidence, positive thinking, personal growth and goal-oriented action.",
    longDescription:
      "Engaging keynote talks and student motivation programs that build self-belief, clarity of purpose, and disciplined academic habits.",
    iconName: "Mic",
    learnMoreHref: "/motivational-speaking",
    enquiryServiceValue: "Motivational Speaking",
    highlights: [
      "Student confidence & mindset",
      "Goal-oriented action habits",
      "Exam stress & focus guidance",
    ],
  },
  {
    id: "science-and-career-awareness",
    title: "Science and Career Awareness",
    shortDescription:
      "Educational sessions that introduce students to science-related opportunities, career options and future pathways.",
    longDescription:
      "Led by a Physics postgraduate and B.Ed. educator, these sessions spark curiosity in science and connect academic subjects with real-world careers.",
    iconName: "Atom",
    learnMoreHref: "/motivational-speaking#science-awareness",
    enquiryServiceValue: "School or College Workshop",
    highlights: [
      "STEM & pure science pathways",
      "Connecting classroom learning to careers",
      "Student curiosity & awareness",
    ],
  },
  {
    id: "educational-workshops-and-training",
    title: "Educational Workshops and Training",
    shortDescription:
      "Interactive training sessions focusing on teaching strategies, learner engagement, presentation skills and career awareness.",
    longDescription:
      "Designed for schools, colleges, students, parents, and educators—combining interactive facilitation with practical frameworks for learning and growth.",
    iconName: "Presentation",
    learnMoreHref: "/workshops",
    enquiryServiceValue: "School or College Workshop",
    highlights: [
      "Faculty & teacher development",
      "Student career awareness camps",
      "Parent orientation workshops",
    ],
  },
];

export const DROPDOWN_SERVICES = [
  {
    title: "All Career Services",
    description: "Complete overview of guidance & programmes",
    href: "/services",
  },
  {
    title: "Guidance After Class 10",
    description: "Streams, polytechnic, vocational & skill paths",
    href: "/career-guidance-after-10th",
  },
  {
    title: "Guidance After Intermediate",
    description: "Degrees, professional courses & career tracks",
    href: "/career-guidance-after-intermediate",
  },
  {
    title: "Psychometric Career Assessment",
    description: "Explore interests, aptitude & strengths",
    href: "/psychometric-assessment",
  },
  {
    title: "Personalised Career Counselling",
    description: "One-on-one counselling & career roadmap",
    href: "/career-counselling",
  },
  {
    title: "Competitive Exam Guidance",
    description: "Exam pathways, eligibility & planning",
    href: "/competitive-exam-guidance",
  },
  {
    title: "College & Course Selection",
    description: "Evaluating colleges & higher education options",
    href: "/college-course-guidance",
  },
  {
    title: "Scholarships & Opportunities",
    description: "Scholarship awareness & eligibility guidance",
    href: "/scholarships",
  },
  {
    title: "Personality & Motivation",
    description: "Confidence, communication & goal-setting",
    href: "/personality-development",
  },
  {
    title: "Parent Awareness Programmes",
    description: "Supporting informed family career choices",
    href: "/parent-awareness",
  },
  {
    title: "Motivational Speaking & Workshops",
    description: "Institutional talks, science & faculty sessions",
    href: "/workshops",
  },
] as const;

export const CONSULTATION_SERVICE_OPTIONS = [
  "Career Guidance After 10th",
  "Career Guidance After Intermediate",
  "Psychometric Career Assessment",
  "Personalised Career Counselling",
  "Competitive Exam Guidance",
  "College & Course Selection",
  "Scholarship Guidance",
  "Personality Development",
  "Parent Awareness Programme",
  "Motivational Speaking",
  "School or College Workshop",
  "Other Enquiry",
] as const;

export const WORKSHOP_SESSION_TYPES = [
  "Student Motivational Session",
  "Career Awareness Program",
  "School / College Workshop",
  "Parent Awareness Session",
  "Science Awareness Program",
  "Teacher Development Workshop",
  "Confidence-Building Session",
  "Educational Planning Discussion",
] as const;
