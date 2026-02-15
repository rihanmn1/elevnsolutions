import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { cn } from "@/lib/utils";

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      <InfiniteSlider gap={40} duration={30} durationOnHover={60}>
        {logos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            width={logo.width || 100}
            height={logo.height || 24}
            className="h-5 w-auto opacity-40 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300"
          />
        ))}
      </InfiniteSlider>
    </div>
  );
}
