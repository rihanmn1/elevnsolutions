import { Cpu, Sparkles, Shield } from "lucide-react";
import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";
import TiltCard from "@/components/animations/TiltCard";

const values = [
  { icon: Cpu, title: "Technology", description: "Cutting-edge solutions that drive innovation." },
  { icon: Sparkles, title: "Innovation", description: "Creative approaches to complex challenges." },
  { icon: Shield, title: "Trust", description: "Reliable partnerships built on integrity." },
];

const ValuePropositionSection = () => (
  <section className="py-24 md:py-32 bg-secondary/30">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <BlurText text="What Drives Us" className="text-3xl md:text-4xl lg:text-5xl font-bold" />
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {values.map((value, index) => (
          <FadeContent key={value.title} delay={0.1 * index}>
            <TiltCard className="h-full">
              <div className="glass-matte p-10 h-full rounded-xl text-center">
                <value.icon className="w-12 h-12 mx-auto mb-6" strokeWidth={1} />
                <h4 className="font-heading font-bold text-2xl mb-4">{value.title}</h4>
                <p className="text-grey">{value.description}</p>
              </div>
            </TiltCard>
          </FadeContent>
        ))}
      </div>
    </div>
  </section>
);

export default ValuePropositionSection;
