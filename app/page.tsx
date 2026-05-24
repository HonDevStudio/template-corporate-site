import { FEATURES } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ChatbotWidget } from "@/components/chatbot/ChatbotWidget";
import { FloatingCTA } from "@/components/ui/FloatingCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TeamSection />
        <FaqSection />
        {FEATURES.blog && <BlogPreviewSection />}
        <ContactSection />
      </main>
      <Footer />
      {FEATURES.chatbot && <ChatbotWidget />}
      <FloatingCTA />
    </>
  );
}
