import { motion } from "framer-motion";

interface ShinyTextProps {
  text: string;
  className?: string;
  shimmerWidth?: number;
}

const ShinyText = ({
  text,
  className = "",
  shimmerWidth = 100,
}: ShinyTextProps) => {
  return (
    <motion.span
      className={`relative inline-block overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(
          90deg,
          hsl(var(--foreground)) 0%,
          hsl(var(--foreground)) 40%,
          hsl(var(--silver)) 50%,
          hsl(var(--foreground)) 60%,
          hsl(var(--foreground)) 100%
        )`,
        backgroundSize: `${shimmerWidth * 2}% 100%`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
      animate={{
        backgroundPosition: [`${shimmerWidth}% 0%`, `-${shimmerWidth}% 0%`],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {text}
    </motion.span>
  );
};

export default ShinyText;
