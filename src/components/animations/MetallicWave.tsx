import { motion } from "framer-motion";

const MetallicWave = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Ambient gradient background */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(60, 60, 60, 0.3) 0%, transparent 70%)",
        }}
      />

      {/* Main flowing metallic ribbon */}
      <svg
        className="absolute w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main metallic gradient - flowing ribbon */}
          <linearGradient id="ribbonGradient" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(40, 40, 40, 0)" />
            <stop offset="15%" stopColor="rgba(80, 80, 80, 0.3)" />
            <stop offset="35%" stopColor="rgba(150, 150, 150, 0.6)" />
            <stop offset="50%" stopColor="rgba(220, 220, 220, 0.9)" />
            <stop offset="65%" stopColor="rgba(150, 150, 150, 0.6)" />
            <stop offset="85%" stopColor="rgba(80, 80, 80, 0.3)" />
            <stop offset="100%" stopColor="rgba(40, 40, 40, 0)" />
          </linearGradient>
          
          {/* Secondary ribbon */}
          <linearGradient id="ribbonGradient2" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(50, 50, 50, 0)" />
            <stop offset="30%" stopColor="rgba(100, 100, 100, 0.25)" />
            <stop offset="50%" stopColor="rgba(180, 180, 180, 0.5)" />
            <stop offset="70%" stopColor="rgba(100, 100, 100, 0.25)" />
            <stop offset="100%" stopColor="rgba(50, 50, 50, 0)" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="ribbonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Primary wave ribbon - center positioned */}
        <motion.path
          d="M-100,540 C150,480 350,420 550,480 C750,540 900,600 1100,540 C1300,480 1500,420 1700,500 C1900,580 2020,520 2100,540"
          stroke="url(#ribbonGradient)"
          strokeWidth="3"
          fill="none"
          filter="url(#ribbonGlow)"
          strokeLinecap="round"
          animate={{
            d: [
              "M-100,540 C150,480 350,420 550,480 C750,540 900,600 1100,540 C1300,480 1500,420 1700,500 C1900,580 2020,520 2100,540",
              "M-100,520 C150,560 350,500 550,440 C750,480 900,540 1100,580 C1300,520 1500,480 1700,540 C1900,500 2020,560 2100,520",
              "M-100,540 C150,480 350,420 550,480 C750,540 900,600 1100,540 C1300,480 1500,420 1700,500 C1900,580 2020,520 2100,540",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Secondary wave - offset above */}
        <motion.path
          d="M-100,500 C200,440 400,380 600,440 C800,500 950,560 1150,500 C1350,440 1550,380 1750,460 C1950,540 2020,480 2100,500"
          stroke="url(#ribbonGradient2)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity={0.6}
          animate={{
            d: [
              "M-100,500 C200,440 400,380 600,440 C800,500 950,560 1150,500 C1350,440 1550,380 1750,460 C1950,540 2020,480 2100,500",
              "M-100,480 C200,520 400,460 600,400 C800,440 950,500 1150,540 C1350,480 1550,440 1750,500 C1950,460 2020,520 2100,480",
              "M-100,500 C200,440 400,380 600,440 C800,500 950,560 1150,500 C1350,440 1550,380 1750,460 C1950,540 2020,480 2100,500",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />

        {/* Tertiary wave - offset below */}
        <motion.path
          d="M-100,580 C100,520 300,460 500,520 C700,580 850,640 1050,580 C1250,520 1450,460 1650,540 C1850,620 2020,560 2100,580"
          stroke="url(#ribbonGradient2)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          opacity={0.4}
          animate={{
            d: [
              "M-100,580 C100,520 300,460 500,520 C700,580 850,640 1050,580 C1250,520 1450,460 1650,540 C1850,620 2020,560 2100,580",
              "M-100,560 C100,600 300,540 500,480 C700,520 850,580 1050,620 C1250,560 1450,520 1650,580 C1850,540 2020,600 2100,560",
              "M-100,580 C100,520 300,460 500,520 C700,580 850,640 1050,580 C1250,520 1450,460 1650,540 C1850,620 2020,560 2100,580",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </svg>

      {/* Subtle ambient orbs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 60%)",
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default MetallicWave;
