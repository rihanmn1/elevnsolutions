import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { ArrowRight, Check } from "lucide-react";

interface SlideToConfirmProps {
  text?: string;
  confirmText?: string;
  navigateTo?: string;
  className?: string;
  onConfirm?: () => void;
}

const SlideToConfirm = ({
  text = "Slide to Confirm",
  confirmText = "Confirmed!",
  navigateTo = "/contact",
  className = "",
  onConfirm,
}: SlideToConfirmProps) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const x = useMotionValue(0);
  const containerWidth = containerRef.current?.offsetWidth || 300;
  const handleWidth = 64;
  const maxDrag = containerWidth - handleWidth - 8;
  
  const progress = useTransform(x, [0, maxDrag], [0, 1]);
  const backgroundOpacity = useTransform(x, [0, maxDrag * 0.8, maxDrag], [0, 0.3, 0.6]);
  const textOpacity = useTransform(x, [0, maxDrag * 0.5], [1, 0]);
  const checkOpacity = useTransform(x, [maxDrag * 0.7, maxDrag], [0, 1]);

  const fireConfetti = () => {
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#C0C0C0", "#FFFFFF", "#888888", "#A0A0A0"],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#C0C0C0", "#FFFFFF", "#888888", "#A0A0A0"],
      });
    }, 250);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    const currentX = x.get();
    
    if (currentX >= maxDrag * 0.85) {
      // Confirm action
      animate(x, maxDrag, { type: "spring", stiffness: 300, damping: 30 });
      setIsConfirmed(true);
      fireConfetti();
      onConfirm?.();
      
      // Navigate after animation
      setTimeout(() => {
        navigate(navigateTo);
      }, 1500);
    } else {
      // Reset
      animate(x, 0, { type: "spring", stiffness: 400, damping: 40 });
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative h-16 md:h-[72px] w-full max-w-sm rounded-full overflow-hidden ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(40,40,40,0.9) 0%, rgba(20,20,20,0.95) 100%)",
        boxShadow: "0 4px 30px rgba(192, 192, 192, 0.15), inset 0 1px 0 rgba(255,255,255,0.1)",
        border: "1px solid rgba(192, 192, 192, 0.2)",
      }}
    >
      {/* Success background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-silver/20 to-silver/40 rounded-full"
        style={{ opacity: backgroundOpacity }}
      />

      {/* Text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: textOpacity }}
      >
        <span className="text-silver font-heading font-semibold tracking-wide pl-12">
          {text}
        </span>
      </motion.div>

      {/* Confirmed text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: checkOpacity }}
      >
        <span className="text-foreground font-heading font-semibold tracking-wide flex items-center gap-2">
          <Check className="w-5 h-5" />
          {confirmText}
        </span>
      </motion.div>

      {/* Draggable handle */}
      <motion.div
        className="absolute top-1 left-1 h-14 md:h-[64px] w-14 md:w-16 rounded-full cursor-grab active:cursor-grabbing flex items-center justify-center"
        style={{
          x,
          background: isConfirmed 
            ? "linear-gradient(135deg, #C0C0C0 0%, #888888 100%)"
            : "linear-gradient(135deg, rgba(192,192,192,0.9) 0%, rgba(136,136,136,0.9) 100%)",
          boxShadow: isDragging 
            ? "0 0 20px rgba(192, 192, 192, 0.5)" 
            : "0 2px 10px rgba(0,0,0,0.3)",
        }}
        drag={!isConfirmed ? "x" : false}
        dragConstraints={{ left: 0, right: maxDrag }}
        dragElastic={0}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        whileHover={!isConfirmed ? { scale: 1.05 } : undefined}
        whileTap={!isConfirmed ? { scale: 0.95 } : undefined}
      >
        {isConfirmed ? (
          <Check className="w-6 h-6 text-background" />
        ) : (
          <ArrowRight className="w-6 h-6 text-background" />
        )}
      </motion.div>

      {/* Shimmer effect */}
      {!isConfirmed && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
          animate={{
            backgroundPosition: ["200% 0%", "-200% 0%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}
    </div>
  );
};

export default SlideToConfirm;
