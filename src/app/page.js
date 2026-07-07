import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyHireMeSection } from "@/components/sections/WhyHireMeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { DataAnalyticsSection } from "@/components/sections/DataAnalyticsSection";
import { ProcessTestimonialSection } from "@/components/sections/ProcessTestimonialSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full flex flex-col items-center">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <WhyHireMeSection />
        <ProjectsSection />
        <DataAnalyticsSection />
        <ProcessTestimonialSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
