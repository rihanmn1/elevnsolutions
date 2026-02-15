import { motion } from "framer-motion";

interface WaveBackgroundProps {
  className?: string;
}

const WaveBackground = ({ className = "" }: WaveBackgroundProps) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Abstract metallic wave layers */}
      <motion.div
        className="absolute -right-1/4 top-1/4 w-[800px] h-[800px] opacity-20"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--silver))" stopOpacity="0.3" />
              <stop offset="50%" stopColor="hsl(var(--foreground))" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(var(--silver))" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path
            d="M400 100 Q550 200 500 400 Q450 600 400 700 Q350 600 300 400 Q250 200 400 100"
            stroke="url(#waveGradient1)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M400 150 Q500 250 460 400 Q420 550 400 650 Q380 550 340 400 Q300 250 400 150"
            stroke="url(#waveGradient1)"
            strokeWidth="0.5"
            fill="none"
          />
        </svg>
      </motion.div>

      <motion.div
        className="absolute -left-1/4 bottom-1/4 w-[600px] h-[600px] opacity-15"
        animate={{
          rotate: [360, 0],
        }}
        transition={{
          duration: 80,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--foreground))" stopOpacity="0.2" />
              <stop offset="100%" stopColor="hsl(var(--silver))" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <ellipse
            cx="300"
            cy="300"
            rx="200"
            ry="100"
            stroke="url(#waveGradient2)"
            strokeWidth="1"
            fill="none"
            transform="rotate(45 300 300)"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="250"
            ry="120"
            stroke="url(#waveGradient2)"
            strokeWidth="0.5"
            fill="none"
            transform="rotate(45 300 300)"
          />
        </svg>
      </motion.div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-silver/30"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
};

export default WaveBackground;
