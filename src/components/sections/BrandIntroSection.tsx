import BlurText from "@/components/animations/BlurText";
import FadeContent from "@/components/animations/FadeContent";
import ShinyText from "@/components/animations/ShinyText";

const BrandIntroSection = () => {
  return (
    <section className="py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeContent delay={0.1}>
            <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-4">
              Who We Are
            </p>
          </FadeContent>

          <BlurText
            text="We are ELEVN — your strategic technology partner."
            className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8"
            delay={0.2}
          />

          <FadeContent delay={0.4}>
            <p className="text-lg md:text-xl text-grey leading-relaxed mb-6">
              We don't just build websites or run campaigns. We architect digital ecosystems 
              that drive measurable business growth. From enterprise-grade IT solutions to 
              data-driven marketing systems, we partner with forward-thinking businesses 
              to create lasting competitive advantage.
            </p>
          </FadeContent>

          <FadeContent delay={0.6}>
            <p className="text-lg text-grey-light">
              <ShinyText text="Innovation" className="font-semibold" /> • 
              <ShinyText text=" Technology" className="font-semibold" /> • 
              <ShinyText text=" Trust" className="font-semibold" />
            </p>
          </FadeContent>
        </div>
      </div>
    </section>
  );
};

export default BrandIntroSection;
