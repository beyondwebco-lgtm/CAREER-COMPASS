import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AudienceSection } from "@/components/home/AudienceSection";
import { AboutConsultantSection } from "@/components/home/AboutConsultantSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PathwaysSection } from "@/components/home/PathwaysSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { CertificationsPreviewSection } from "@/components/home/CertificationsPreviewSection";
import { SpeakingWorkshopsSection } from "@/components/home/SpeakingWorkshopsSection";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { MissionVisionSection } from "@/components/home/MissionVisionSection";
import { SocialMediaSection } from "@/components/home/SocialMediaSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { createPageMetadata } from "@/lib/seo";

const baseMeta = createPageMetadata({
  title: "Pick My Career | Career Counsellor in Chittoor",
  description:
    "Discover your potential with Lakshmi Prasad K S. Explore career counselling, psychometric assessments, guidance after 10th and Intermediate, competitive exam guidance and college selection in Chittoor.",
  path: "/",
});

export const metadata: Metadata = {
  ...baseMeta,
  title: {
    absolute: "Pick My Career | Career Counsellor in Chittoor",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AudienceSection />
      <AboutConsultantSection />
      <ServicesSection />
      <PathwaysSection />
      <ProcessSection />
      <WhyChooseSection />
      <CertificationsPreviewSection />
      <SpeakingWorkshopsSection />
      <GalleryPreviewSection />
      <MissionVisionSection />
      <SocialMediaSection />
      <FaqSection />
      <ConsultationSection />
    </>
  );
}
