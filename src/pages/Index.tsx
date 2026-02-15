import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/sections/HeroSection";
import BrandIntroSection from "@/components/sections/BrandIntroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import MarketingShowcaseSection from "@/components/sections/MarketingShowcaseSection";
import ClientsSection from "@/components/sections/ClientsSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import Footer from "@/components/sections/Footer";

const Index = () => {
  return (
    <MainLayout>
      <HeroSection />
      <BrandIntroSection />
      <ServicesSection />
      <MarketingShowcaseSection />
      <ClientsSection />
      <PortfolioSection />
      <ProcessSection />
      <ValuePropositionSection />
      <FinalCTASection />
      <Footer />
    </MainLayout>
  );
};

export default Index;
