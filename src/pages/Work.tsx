import MainLayout from "@/components/layout/MainLayout";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/sections/Footer";

const projects = [
  {
    title: "Nexus Finance",
    category: "Web Development",
    description: "A comprehensive fintech platform with real-time trading capabilities and advanced analytics dashboard.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tags: ["React", "TypeScript", "Node.js"]
  },
  {
    title: "Aura Wellness",
    category: "Brand & UI/UX",
    description: "Complete brand identity and mobile app design for a premium wellness and meditation platform.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop",
    tags: ["Branding", "Mobile App", "UI Design"]
  },
  {
    title: "Vertex Logistics",
    category: "Full Stack",
    description: "Enterprise logistics management system with real-time tracking and automated dispatching.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
    tags: ["Next.js", "PostgreSQL", "AWS"]
  },
  {
    title: "Pulse Media",
    category: "Digital Marketing",
    description: "Strategic digital presence transformation resulting in 300% increase in engagement.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    tags: ["SEO", "Content Strategy", "Analytics"]
  },
  {
    title: "Echo Restaurants",
    category: "Web & Mobile",
    description: "Multi-location restaurant chain's digital ordering system and customer loyalty platform.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    tags: ["React Native", "Firebase", "Stripe"]
  },
  {
    title: "Cipher Security",
    category: "Enterprise Solution",
    description: "Advanced cybersecurity dashboard with threat detection and compliance management.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    tags: ["Vue.js", "Python", "Docker"]
  }
];

const Work = () => {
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
              Portfolio
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 relative z-10"
            >
              <span className="text-metallic">Our</span>{" "}
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">Work</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto relative z-10"
            >
              A showcase of projects where vision meets execution. Each piece represents our commitment to excellence.
            </motion.p>
            
            {/* Decorative lines */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="w-24 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto mt-8"
            />
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card overflow-hidden group cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs uppercase tracking-wider text-primary mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-heading text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-secondary/50 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </MainLayout>
  );
};

export default Work;
