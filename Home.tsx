/**
 * Zappro Landing Page - Limpeza Corporativa Premium
 * Design: "Elevated Clean" — Luxury Minimalism
 * Colors: Navy #0E2038 + Orange #F07F3C + White
 * Typography: Outfit (headings) + DM Sans (body)
 */

import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTAFinalSection } from "@/components/sections/CTAFinalSection";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <DifferentialsSection />
        <BenefitsSection />
        <SocialProofSection />
        <ProcessSection />
        <AboutSection />
        <FAQSection />
        <CTAFinalSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
