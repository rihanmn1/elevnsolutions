import { useMemo } from "react";
import { GradientHeading } from "@/components/ui/gradient-heading";
import { LogoCarousel } from "@/components/ui/logo-carousel";
import { Briefcase } from "lucide-react";

// Import client logos
import ezonLogo from "@/assets/clients/ezon-logo.png";
import clientLogo1 from "@/assets/clients/client-logo-1.png";
import clientLogo2 from "@/assets/clients/client-logo-2.png";
import whitecapLogo from "@/assets/clients/whitecap-logo.png";
import clientLogo3 from "@/assets/clients/client-logo-3.jpg";
import clientLogo4 from "@/assets/clients/client-logo-4.jpg";
import clientLogo5 from "@/assets/clients/client-logo-5.png";

interface ClientItem {
  name: string;
  logo?: string;
  type: "international" | "national";
}

const clients: ClientItem[] = [
  { name: "Ezon", logo: ezonLogo, type: "international" },
  { name: "White Cap Est.", logo: whitecapLogo, type: "international" },
  { name: "Client 1", logo: clientLogo1, type: "international" },
  { name: "Client 2", logo: clientLogo2, type: "international" },
  { name: "Client 3", logo: clientLogo3, type: "international" },
  { name: "Client 4", logo: clientLogo4, type: "international" },
  { name: "Client 5", logo: clientLogo5, type: "international" },
  { name: "Milestone", type: "national" },
  { name: "Secure Electronics", type: "national" },
  { name: "Urban Homes", type: "national" },
  { name: "MyInterio", type: "national" },
  { name: "SpaceMark", type: "national" },
  { name: "Landmark Engineers", type: "national" },
];

const ClientsSection = () => {
  const allLogos = useMemo(() => {
    return clients.map((client, index) => ({
      name: client.name,
      id: index + 1,
      img: (props: React.SVGProps<SVGSVGElement>) => (
        client.logo ? (
          <img
            src={client.logo}
            alt={client.name}
            className={props.className}
            style={{ objectFit: 'contain' }} // Ensure images fit well
          />
        ) : (
          <div className={`flex items-center justify-center ${props.className}`}>
            <span className="text-xs font-bold text-muted-foreground text-center">{client.name}</span>
          </div>
        )
      ),
    }));
  }, []);

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-background">
      {/* Ambient background glow - kept from original */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <p className="text-sm font-body text-muted-foreground uppercase tracking-widest">
            Trusted By
          </p>
          <GradientHeading variant="secondary" size="lg" className="font-heading">
            Our Major Clients
          </GradientHeading>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Partnering with leading brands locally and internationally to deliver excellence.
          </p>
        </div>

        <LogoCarousel columnCount={3} logos={allLogos} />
      </div>
    </section>
  );
};

export default ClientsSection;
