import { Link } from "react-router-dom";
import { 
  Globe, 
  Code2, 
  Cog, 
  HeadphonesIcon, 
  Zap,
  Share2,
  TrendingUp,
  Search,
  FileText,
  Video,
  Palette,
  LucideIcon
} from "lucide-react";
import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";
import Magnet from "@/components/animations/Magnet";
import Stack from "@/components/animations/Stack";

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const itServices: ServiceItem[] = [
  { icon: Globe, title: "Website Design & Development", description: "Premium, conversion-optimized websites that reflect your brand excellence." },
  { icon: Code2, title: "Web Applications & Systems", description: "Custom web applications built for performance, security, and scale." },
  { icon: Cog, title: "Business Automation", description: "Streamline operations with intelligent automation systems." },
  { icon: HeadphonesIcon, title: "Technical Consulting", description: "Expert guidance on technology strategy and digital transformation." },
  { icon: Zap, title: "Performance Optimization", description: "Maximize speed, efficiency, and user experience across platforms." },
];

const marketingServices: ServiceItem[] = [
  { icon: Share2, title: "Social Media Systems", description: "Strategic social presence that builds engaged communities." },
  { icon: TrendingUp, title: "Performance Advertising", description: "Data-driven campaigns that deliver measurable ROI." },
  { icon: Search, title: "SEO Growth", description: "Organic visibility strategies for long-term success." },
  { icon: FileText, title: "Content Strategy", description: "Compelling content that drives engagement and conversions." },
  { icon: Video, title: "Video Marketing", description: "High-impact video content for brand storytelling." },
  { icon: Palette, title: "Creative Campaigns", description: "Innovative campaigns that capture attention and inspire action." },
];

const ServiceCard = ({ service }: { service: ServiceItem }) => {
  const Icon = service.icon;
  return (
    <div className="glass-matte glass-reflection p-8 h-full rounded-xl min-h-[200px]">
      <Icon className="w-10 h-10 mb-6 text-foreground" strokeWidth={1.5} />
      <h4 className="font-heading font-semibold text-lg mb-3">
        {service.title}
      </h4>
      <p className="text-grey text-sm leading-relaxed">
        {service.description}
      </p>
    </div>
  );
};

const ServicesSection = () => {
  const itCards = itServices.map((service, index) => (
    <ServiceCard key={index} service={service} />
  ));

  const marketingCards = marketingServices.map((service, index) => (
    <ServiceCard key={index} service={service} />
  ));

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeContent>
            <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-4">
              What We Do
            </p>
          </FadeContent>
          <BlurText
            text="Enterprise-Grade IT & Digital Solutions"
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
          />
        </div>

        {/* Stacks Container */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16">
          {/* IT Solutions Stack */}
          <div>
            <FadeContent delay={0.2}>
              <h3 className="text-xl md:text-2xl font-heading font-semibold mb-8 text-center">
                IT Solutions
              </h3>
            </FadeContent>
            <FadeContent delay={0.3}>
              <div className="relative h-[280px] md:h-[260px]">
                <Stack
                  cards={itCards}
                  randomRotation={true}
                  sensitivity={150}
                  sendToBackOnClick={true}
                  autoplay={true}
                  autoplayDelay={4000}
                  pauseOnHover={true}
                  cardClassName="rounded-xl"
                />
              </div>
              <p className="text-center text-sm text-muted-foreground mt-6">
                Drag or click to explore services
              </p>
            </FadeContent>
          </div>

          {/* Marketing Stack */}
          <div>
            <FadeContent delay={0.2}>
              <h3 className="text-xl md:text-2xl font-heading font-semibold mb-8 text-center">
                Digital Marketing
              </h3>
            </FadeContent>
            <FadeContent delay={0.4}>
              <div className="relative h-[280px] md:h-[260px]">
                <Stack
                  cards={marketingCards}
                  randomRotation={true}
                  sensitivity={150}
                  sendToBackOnClick={true}
                  autoplay={true}
                  autoplayDelay={5000}
                  pauseOnHover={true}
                  cardClassName="rounded-xl"
                />
              </div>
              <p className="text-center text-sm text-muted-foreground mt-6">
                Drag or click to explore services
              </p>
            </FadeContent>
          </div>
        </div>

        {/* CTA */}
        <FadeContent delay={0.5}>
          <div className="text-center">
            <Magnet>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-lg transition-all duration-300 hover:scale-105 silver-glow"
              >
                Explore All Services
              </Link>
            </Magnet>
          </div>
        </FadeContent>
      </div>
    </section>
  );
};

export default ServicesSection;
