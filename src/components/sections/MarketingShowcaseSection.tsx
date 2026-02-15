import { Link } from "react-router-dom";
import { 
  BarChart3, 
  Target, 
  SearchCheck, 
  PenTool, 
  PlayCircle, 
  Megaphone,
  LucideIcon
} from "lucide-react";
import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";
import Magnet from "@/components/animations/Magnet";
import { useRef, useEffect, useState, useCallback } from "react";

interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
}

const capabilities: Capability[] = [
  {
    icon: BarChart3,
    title: "Social Media Systems",
    description: "Strategic social presence that builds engaged communities and drives brand growth.",
  },
  {
    icon: Target,
    title: "Performance Advertising",
    description: "Data-driven campaigns across Google & Meta that deliver measurable ROI.",
  },
  {
    icon: SearchCheck,
    title: "SEO Growth",
    description: "Organic visibility strategies with technical SEO and keyword optimization.",
  },
  {
    icon: PenTool,
    title: "Content Strategy",
    description: "Compelling content that drives engagement, traffic, and conversions.",
  },
  {
    icon: PlayCircle,
    title: "Video Marketing",
    description: "High-impact video content for brand storytelling and audience engagement.",
  },
  {
    icon: Megaphone,
    title: "Creative Campaigns",
    description: "Innovative multi-platform campaigns that capture attention and inspire action.",
  },
];

const MarketingShowcaseSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollNext = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 300;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScroll - 5) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(scrollNext, 3000);
    return () => clearInterval(interval);
  }, [isPaused, scrollNext]);

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <FadeContent>
            <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-4">
              Digital Marketing Capabilities
            </p>
          </FadeContent>
          <BlurText
            text="Services."
            className="text-4xl md:text-5xl lg:text-6xl font-bold"
          />
        </div>

        {/* Horizontal Scrolling Cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-6 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            const num = String(index + 1).padStart(3, "0");
            return (
              <FadeContent key={cap.title} delay={index * 0.08}>
                <div className="glass-matte glass-reflection rounded-2xl p-7 flex flex-col justify-between min-w-[260px] w-[280px] md:w-[300px] h-[320px] snap-start shrink-0 group hover:border-primary/20 transition-all duration-300">
                  {/* Number tag */}
                  <div>
                    <span className="text-xs text-muted-foreground font-mono tracking-wider">
                      {"{ "}
                      {num}
                      {" }"}
                    </span>

                    {/* Icon */}
                    <div className="mt-6">
                      <Icon className="w-10 h-10 text-foreground" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Title + Description */}
                  <div>
                    <h4 className="font-heading font-bold text-base uppercase tracking-wide mb-2">
                      {cap.title}
                    </h4>
                    <p className="text-sm text-grey leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </FadeContent>
            );
          })}
        </div>

        {/* CTA */}
        <FadeContent delay={0.5}>
          <div className="mt-10">
            <Magnet>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-8 py-4 border border-primary text-primary font-heading font-semibold rounded-lg transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                View Marketing Work
              </Link>
            </Magnet>
          </div>
        </FadeContent>
      </div>
    </section>
  );
};

export default MarketingShowcaseSection;
