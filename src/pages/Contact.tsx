import MainLayout from "@/components/layout/MainLayout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/sections/Footer";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { HighlightGroup, HighlighterItem, Particles } from "@/components/ui/highlighter";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  const services = ["Web Development", "UI/UX Design", "Branding", "Digital Marketing"];

  return (
    <MainLayout>
      <section className="min-h-screen py-32 px-6 lg:px-12 relative">
        <Particles
          className="absolute inset-0 -z-10"
          quantity={40}
          color="#c0c0c0"
          staticity={30}
          ease={70}
        />

        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-radial from-primary/20 via-primary/5 to-transparent blur-3xl pointer-events-none" />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 block relative z-10"
            >
              Get In Touch
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 relative z-10"
            >
              <span className="text-metallic">Contact</span>{" "}
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">Us</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto relative z-10"
            >
              Ready to elevate your digital presence? Let's start a conversation about your next project.
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="w-24 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto mt-8"
            />
          </motion.div>

          <HighlightGroup className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <HighlighterItem>
                <div className="relative z-20 rounded-xl bg-background/80 backdrop-blur-sm p-8">
                  <h2 className="font-heading text-xl font-semibold mb-6 flex items-center gap-2">
                    <Send className="w-5 h-5 text-primary" />
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-muted-foreground">Name</label>
                        <Input
                          placeholder="John Doe"
                          required
                          className="bg-secondary/30 border-border/50 focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block text-muted-foreground">Email</label>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          required
                          className="bg-secondary/30 border-border/50 focus:border-primary"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-muted-foreground">Subject</label>
                      <Input
                        placeholder="Project Inquiry"
                        required
                        className="bg-secondary/30 border-border/50 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-3 block text-muted-foreground">I'm interested in...</label>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {services.map((service) => (
                          <button
                            key={service}
                            type="button"
                            className="px-3 py-1.5 text-xs rounded-full border border-border/50 bg-secondary/20 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
                          >
                            {service}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-muted-foreground">Message</label>
                      <Textarea
                        placeholder="Tell us about your project..."
                        rows={5}
                        required
                        className="bg-secondary/30 border-border/50 focus:border-primary resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-silver py-6 text-base font-medium"
                    >
                      {isSubmitting ? "Sending..." : (
                        <>
                          Send Message
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </HighlighterItem>
            </motion.div>

            {/* Contact Info Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <HighlighterItem>
                <div className="relative z-20 rounded-xl bg-background/80 backdrop-blur-sm p-8">
                  <h2 className="font-heading text-xl font-semibold mb-3">
                    Let's Build Something Extraordinary
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Whether you're looking to launch a new product, revamp your digital presence,
                    or explore innovative solutions, we're here to help transform your vision into reality.
                  </p>
                </div>
              </HighlighterItem>

              {[
                { icon: Mail, label: "Email", value: "elevnsolutions@gmail.com", href: "mailto:elevnsolutions@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 70904 21820", href: "tel:+917090421820" },
                { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp", href: "https://wa.me/917090421820" },
                { icon: MapPin, label: "Location", value: "Mangaluru, Karnataka" },
              ].map((item, i) => (
                <HighlighterItem key={item.label}>
                  <a
                    href={item.href}
                    target={item.href?.startsWith('http') ? "_blank" : undefined}
                    rel={item.href?.startsWith('http') ? "noopener noreferrer" : undefined}
                    className={`relative z-20 rounded-xl bg-background/80 backdrop-blur-sm p-6 flex items-center gap-4 transition-colors hover:bg-secondary/50 ${item.href ? 'cursor-pointer' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{item.label}</h3>
                      <p className="text-muted-foreground text-sm">{item.value}</p>
                    </div>
                  </a>
                </HighlighterItem>
              ))}

              <HighlighterItem>
                <div className="relative z-20 rounded-xl bg-background/80 backdrop-blur-sm p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    ⚡ Response time: Within 24 hours
                  </p>
                </div>
              </HighlighterItem>
            </motion.div>
          </HighlightGroup>
        </div>
      </section>
      <Footer />
    </MainLayout>
  );
};

export default Contact;
