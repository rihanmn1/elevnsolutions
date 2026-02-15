import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";
import Magnet from "@/components/animations/Magnet";
import Stack from "@/components/animations/Stack";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Enterprise Platform Redesign",
    category: "Web Development",
    description: "Complete digital transformation for a Fortune 500 company.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    id: "2",
    title: "E-Commerce Growth System",
    category: "Digital Marketing",
    description: "300% revenue increase through integrated marketing systems.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
  },
  {
    id: "3",
    title: "SaaS Dashboard UI",
    category: "UI/UX Design",
    description: "Premium analytics dashboard for data-driven decisions.",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
  },
  {
    id: "4",
    title: "Brand Identity System",
    category: "Branding",
    description: "Complete visual identity for a tech startup.",
    imageUrl: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=600&fit=crop",
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="relative glass-matte rounded-xl overflow-hidden group min-h-[320px]">
      {/* Image */}
      <div className="absolute inset-0">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/20" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
        <p className="text-sm font-body text-silver mb-2">
          {project.category}
        </p>
        <h4 className="font-heading font-semibold text-xl mb-2">
          {project.title}
        </h4>
        <p className="text-sm text-silver-light">
          {project.description}
        </p>
      </div>

      {/* Arrow */}
      <div className="absolute top-6 right-6 p-3 bg-primary-foreground/10 backdrop-blur-sm rounded-full">
        <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
      </div>
    </div>
  );
};

const PortfolioSection = () => {
  const projectCards = projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ));

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeContent>
            <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-4">
              Our Work
            </p>
          </FadeContent>
          <BlurText
            text="Selected Projects"
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
          />
        </div>

        {/* Project Stack */}
        <div className="max-w-2xl mx-auto mb-12">
          <FadeContent delay={0.3}>
            <div className="relative h-[380px]">
              <Stack
                cards={projectCards}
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
              Drag or click to browse projects
            </p>
          </FadeContent>
        </div>

        {/* CTA */}
        <FadeContent delay={0.5}>
          <div className="text-center">
            <Magnet>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-lg transition-all duration-300 hover:scale-105 silver-glow"
              >
                Load More Projects
              </Link>
            </Magnet>
          </div>
        </FadeContent>
      </div>
    </section>
  );
};

export default PortfolioSection;
