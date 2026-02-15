import { useState, useRef, useEffect, ReactNode, useCallback } from "react";
import { motion, useAnimation, useMotionValue, PanInfo } from "framer-motion";

interface StackProps {
  cards: ReactNode[];
  randomRotation?: boolean;
  sensitivity?: number;
  sendToBackOnClick?: boolean;
  animationConfig?: { stiffness: number; damping: number };
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  className?: string;
  cardClassName?: string;
}

const Stack = ({
  cards,
  randomRotation = false,
  sensitivity = 200,
  sendToBackOnClick = false,
  animationConfig = { stiffness: 260, damping: 20 },
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  className = "",
  cardClassName = "",
}: StackProps) => {
  const [cardOrder, setCardOrder] = useState<number[]>(
    cards.map((_, i) => i)
  );
  const [rotations] = useState<number[]>(
    cards.map(() => (randomRotation ? Math.random() * 10 - 5 : 0))
  );
  const controls = useAnimation();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const isHovered = useRef(false);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const sendToBack = useCallback(() => {
    setCardOrder((prev) => {
      const newOrder = [...prev];
      const [first] = newOrder.splice(0, 1);
      newOrder.push(first);
      return newOrder;
    });
  }, []);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = sensitivity;
      if (
        Math.abs(info.offset.x) > threshold ||
        Math.abs(info.offset.y) > threshold
      ) {
        sendToBack();
      }
      controls.start({ x: 0, y: 0, transition: { type: "spring", ...animationConfig } });
    },
    [controls, sendToBack, sensitivity, animationConfig]
  );

  const handleClick = useCallback(() => {
    if (sendToBackOnClick) {
      sendToBack();
    }
  }, [sendToBack, sendToBackOnClick]);

  useEffect(() => {
    if (autoplay) {
      autoplayRef.current = setInterval(() => {
        if (!(pauseOnHover && isHovered.current)) {
          sendToBack();
        }
      }, autoplayDelay);
      
      return () => {
        if (autoplayRef.current) {
          clearInterval(autoplayRef.current);
        }
      };
    }
  }, [autoplay, autoplayDelay, pauseOnHover, sendToBack]);

  return (
    <div
      className={`relative ${className}`}
      style={{ perspective: "1000px" }}
      onMouseEnter={() => (isHovered.current = true)}
      onMouseLeave={() => (isHovered.current = false)}
    >
      {cardOrder.map((cardIndex, stackIndex) => {
        const isTop = stackIndex === 0;
        const zIndex = cards.length - stackIndex;
        const offset = stackIndex * 8;
        const scale = 1 - stackIndex * 0.04;

        return (
          <motion.div
            key={cardIndex}
            className={`absolute top-0 left-0 w-full cursor-grab active:cursor-grabbing ${cardClassName}`}
            style={{
              zIndex,
              x: isTop ? x : 0,
              y: isTop ? y : offset,
              rotate: rotations[cardIndex],
              scale,
            }}
            animate={controls}
            drag={isTop}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.6}
            onDragEnd={isTop ? handleDragEnd : undefined}
            onClick={isTop ? handleClick : undefined}
            initial={false}
            whileHover={isTop ? { scale: 1.02 } : undefined}
            transition={{
              type: "spring",
              ...animationConfig,
            }}
          >
            {cards[cardIndex]}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Stack;
