import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoAbout from "@/components/BentoAbout";
import WorksSection from "@/components/WorksSection";
import CertificationsSection from "@/components/CertificationsSection";
import ExperienceWriteups from "@/components/ExperienceWriteups";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <MotionProvider>
      <div className="min-h-screen bg-[#0D0D0F] text-[#F7F5F2]">
        <Navbar />
        <main>
          <Hero />
          <BentoAbout />
          <WorksSection />
          <CertificationsSection />
          <ExperienceWriteups />
        </main>
        <ContactFooter />
      </div>
    </MotionProvider>
  );
}
