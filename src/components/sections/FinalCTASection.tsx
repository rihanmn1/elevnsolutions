import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";
import SlideToConfirm from "@/components/animations/SlideToConfirm";

const FinalCTASection = () => (
  <section className="py-24 md:py-32">
    <div className="container mx-auto px-6">
      <FadeContent>
        <div className="glass-matte rounded-2xl p-12 md:p-20 text-center silver-glow">
          <BlurText 
            text="Let's Build Technology That Moves Your Business Forward" 
            className="text-2xl md:text-4xl lg:text-5xl font-bold mb-10 max-w-4xl mx-auto" 
          />
          <div className="flex justify-center">
            <SlideToConfirm 
              text="Slide to Book Consultation"
              confirmText="Let's Go!"
              navigateTo="/contact"
            />
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Drag to confirm →
          </p>
        </div>
      </FadeContent>
    </div>
  </section>
);

export default FinalCTASection;
