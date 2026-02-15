import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import SplitText from "@/components/animations/SplitText";
import BlurText from "@/components/animations/BlurText";
import Magnet from "@/components/animations/Magnet";
import GlitchText from "@/components/animations/GlitchText";
import MetallicWave from "@/components/animations/MetallicWave";
import elevnLogo from "@/assets/elevn-logo-2.png";
import { LogoCloud } from "@/components/ui/logo-cloud";

import ezonLogo from "@/assets/clients/ezon-logo.png";
import clientLogo1 from "@/assets/clients/client-logo-1.png";
import clientLogo2 from "@/assets/clients/client-logo-2.png";
import whitecapLogo from "@/assets/clients/whitecap-logo.png";
import clientLogo3 from "@/assets/clients/client-logo-3.jpg";
import clientLogo4 from "@/assets/clients/client-logo-4.jpg";
import clientLogo5 from "@/assets/clients/client-logo-5.png";

const clientLogos = [
  { src: ezonLogo, alt: "Ezon" },
  { src: whitecapLogo, alt: "White Cap Est." },
  { src: clientLogo1, alt: "Client 1" },
  { src: clientLogo2, alt: "Client 2" },
  { src: clientLogo3, alt: "Client 3" },
  { src: clientLogo4, alt: "Client 4" },
  { src: clientLogo5, alt: "Client 5" },
];

const HeroSection = () => {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-background">
      {/* Metallic Wave Background */}
      <MetallicWave />
      
      {/* Main Content - centered with flex-grow */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-20 pb-24">
        {/* Logo */}
        <img 
          src={elevnLogo} 
          alt="ELEVN" 
          className="w-16 h-16 md:w-28 md:h-28 object-contain mb-4 md:mb-6 invert"
        />

        {/* Headline */}
        <div className="mb-6 md:mb-8">
          <SplitText
            text="ELEVATE"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold tracking-tight leading-[1.1]"
            delay={0.3}
            stagger={0.03}
          />
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold tracking-tight leading-[1.1]">
            <SplitText
              text="BEYOND "
              className="inline"
              delay={0.5}
              stagger={0.03}
            />
            <GlitchText
              text="LIMITS"
              className="inline-block cursor-pointer"
              glitchColors={["text-primary/80", "text-muted-foreground"]}
            />
          </div>
        </div>

        {/* Tagline */}
        <BlurText
          text="Technology-driven IT & digital solutions built for scalable growth."
          className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-sm sm:max-w-lg mb-8 md:mb-10 leading-relaxed"
          delay={1.0}
        />

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto px-4 sm:px-0">
          <Magnet strength={0.12}>
            <Link
              to="/contact"
              className="btn-silver px-8 py-3.5 font-heading font-semibold rounded-full text-xs tracking-wider inline-block"
            >
              GET STARTED
            </Link>
          </Magnet>
          
          <Magnet strength={0.12}>
            <button
              onClick={scrollToServices}
              className="glass-card px-8 py-3.5 text-foreground font-heading font-medium rounded-full text-xs tracking-wider transition-all duration-300 hover:bg-secondary/60"
            >
              VIEW SERVICES
            </button>
          </Magnet>
        </div>
      </div>

      {/* Bottom: Logo Cloud + Scroll */}
      <div className="relative z-10 pb-4 px-6">
        <p className="text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 mb-3">
          Trusted by industry leaders
        </p>
        <div className="max-w-2xl mx-auto mb-4">
          <LogoCloud logos={clientLogos} className="[&_img]:invert [&_img]:h-5 [&_img]:opacity-25 [&_img]:hover:opacity-50" />
        </div>
        <button
          onClick={scrollToServices}
          className="mx-auto block scroll-indicator text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll to services"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
