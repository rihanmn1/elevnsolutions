import MainLayout from "@/components/layout/MainLayout";
import { motion } from "framer-motion";
import { Code, Palette, TrendingUp, Globe, Smartphone, Zap } from "lucide-react";
import Footer from "@/components/sections/Footer";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom web applications built with cutting-edge technologies. From responsive websites to complex enterprise solutions.",
    features: ["React & Next.js", "TypeScript", "API Integration", "Performance Optimization"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Human-centered design that creates memorable digital experiences. We blend aesthetics with functionality.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Data-driven strategies that amplify your brand presence and drive measurable results.",
    features: ["SEO Optimization", "Content Strategy", "Analytics", "Campaign Management"]
  },
  {
    icon: Globe,
    title: "Brand Strategy",
    description: "Comprehensive brand development that positions you uniquely in your market.",
    features: ["Brand Identity", "Market Research", "Positioning", "Brand Guidelines"]
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["iOS & Android", "React Native", "App Store Optimization", "Push Notifications"]
  },
  {
    icon: Zap,
    title: "Automation & AI",
    description: "Intelligent automation solutions that streamline operations and unlock new possibilities.",
    features: ["Process Automation", "AI Integration", "Chatbots", "Data Analysis"]
  }
];

const Services = () => {
  return (
    <MainLayout>
      <section className="min-h-screen py-32 px-6 lg:px-12">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 relative"
          >
            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-radial from-primary/20 via-primary/5 to-transparent blur-3xl pointer-events-none" />
            
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 block relative z-10"
            >
              What We Do
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 relative z-10"
            >
              <span className="text-metallic">Our</span>{" "}
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">Services</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto relative z-10"
            >
              Comprehensive digital solutions tailored to elevate your business beyond limits.
            </motion.p>
            
            {/* Decorative lines */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="w-24 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto mt-8"
            />
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card p-8 group hover:border-primary/30 transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-sm text-grey flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </MainLayout>
  );
};

export default Services;
