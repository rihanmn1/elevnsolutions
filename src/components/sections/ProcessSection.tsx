import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Lightbulb, Hammer, Settings, TrendingUp } from "lucide-react";
import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";

const steps = [
  { 
    icon: Search, 
    title: "Discover", 
    description: "Deep dive into your business, goals, and challenges." 
  },
  { 
    icon: Lightbulb, 
    title: "Strategize", 
    description: "Craft data-driven strategies aligned with your vision." 
  },
  { 
    icon: Hammer, 
    title: "Build", 
    description: "Execute with precision using cutting-edge technology." 
  },
  { 
    icon: Settings, 
    title: "Optimize", 
    description: "Refine and enhance for maximum performance." 
  },
  { 
    icon: TrendingUp, 
    title: "Scale", 
    description: "Grow your success with sustainable systems." 
  },
];

const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress based on element position in viewport
      const start = rect.top - windowHeight;
      const end = rect.bottom;
      const total = end - start;
      const current = -start;
      
      const progress = Math.max(0, Math.min(1, current / total));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="process" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeContent>
            <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-4">
              How We Work
            </p>
          </FadeContent>
          <BlurText
            text="Our Process"
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
          />
        </div>

        <div ref={containerRef}>
          {/* Desktop: Horizontal Flow */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Progress Line Background */}
              <div className="absolute top-16 left-0 right-0 h-0.5 bg-border" />
              
              {/* Animated Progress Line */}
              <motion.div
                className="absolute top-16 left-0 h-0.5 progress-line"
                style={{ width: `${scrollProgress * 100}%` }}
              />

              {/* Steps */}
              <div className="flex justify-between relative">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = scrollProgress * steps.length >= index;
                  
                  return (
                    <FadeContent key={step.title} delay={0.1 * index}>
                      <div className="flex flex-col items-center text-center w-40">
                        {/* Icon Circle */}
                        <motion.div
                          className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-500
                            ${isActive ? "bg-primary text-primary-foreground silver-glow" : "bg-secondary text-muted-foreground"}`}
                          animate={{ scale: isActive ? 1.1 : 1 }}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.5} />
                        </motion.div>

                        {/* Step Number */}
                        <span className="text-xs font-body text-muted-foreground mb-2">
                          0{index + 1}
                        </span>

                        {/* Title */}
                        <h4 className="font-heading font-semibold text-lg mb-2">
                          {step.title}
                        </h4>

                        {/* Description */}
                        <p className="text-sm text-grey leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </FadeContent>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile: Vertical Stack */}
          <div className="md:hidden space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              
              return (
                <FadeContent key={step.title} delay={0.1 * index}>
                  <div className="flex gap-6">
                    {/* Left: Line and Icon */}
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center silver-glow">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-0.5 flex-1 bg-border mt-4" />
                      )}
                    </div>

                    {/* Right: Content */}
                    <div className="flex-1 pb-8">
                      <span className="text-xs font-body text-muted-foreground">
                        0{index + 1}
                      </span>
                      <h4 className="font-heading font-semibold text-lg mb-2">
                        {step.title}
                      </h4>
                      <p className="text-sm text-grey leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </FadeContent>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
