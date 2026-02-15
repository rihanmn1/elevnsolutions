import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchColors?: [string, string];
  autoAnimate?: boolean;
}

const GlitchText = ({
  text,
  className = "",
  glitchColors = ["text-red-500", "text-cyan-500"],
  autoAnimate = true,
}: GlitchTextProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  // Auto-trigger glitch effect periodically
  useEffect(() => {
    if (!autoAnimate) return;
    
    const triggerGlitch = () => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 300);
    };

    // Initial glitch after mount
    const initialTimeout = setTimeout(triggerGlitch, 1000);
    
    // Periodic glitch every 3-5 seconds
    const interval = setInterval(() => {
      triggerGlitch();
    }, 3000 + Math.random() * 2000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [autoAnimate]);

  const shouldAnimate = isHovered || isGlitching;

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glitch Layer 1 */}
      <motion.span
        className={`absolute inset-0 ${glitchColors[0]} opacity-0`}
        animate={
          shouldAnimate
            ? {
                x: [-2, 2, -2, 0],
                opacity: [0, 0.8, 0.8, 0],
              }
            : { x: 0, opacity: 0 }
        }
        transition={{
          duration: 0.3,
          repeat: shouldAnimate ? Infinity : 0,
          repeatType: "loop",
        }}
        aria-hidden
      >
        {text}
      </motion.span>

      {/* Glitch Layer 2 */}
      <motion.span
        className={`absolute inset-0 ${glitchColors[1]} opacity-0`}
        animate={
          shouldAnimate
            ? {
                x: [2, -2, 2, 0],
                opacity: [0, 0.8, 0.8, 0],
              }
            : { x: 0, opacity: 0 }
        }
        transition={{
          duration: 0.3,
          repeat: shouldAnimate ? Infinity : 0,
          repeatType: "loop",
          delay: 0.05,
        }}
        aria-hidden
      >
        {text}
      </motion.span>

      {/* Main Text with clip animation */}
      <motion.span
        className="relative"
        animate={
          shouldAnimate
            ? {
                textShadow: [
                  "0 0 0px transparent",
                  "2px 0 0 rgba(255,0,0,0.5), -2px 0 0 rgba(0,255,255,0.5)",
                  "0 0 0px transparent",
                ],
              }
            : { textShadow: "0 0 0px transparent" }
        }
        transition={{
          duration: 0.15,
          repeat: shouldAnimate ? Infinity : 0,
          repeatType: "mirror",
        }}
      >
        {text}
      </motion.span>
    </div>
  );
};

export default GlitchText;
