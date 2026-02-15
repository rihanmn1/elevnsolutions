import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  splitType?: "chars" | "words";
  onComplete?: () => void;
}

const SplitText = ({
  text,
  className = "",
  delay = 0,
  duration = 0.6,
  stagger = 0.03,
  ease = "power3.out",
  splitType = "chars",
  onComplete,
}: SplitTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  const splitIntoElements = useCallback(() => {
    if (splitType === "chars") {
      return text.split("").map((char, i) => (
        <span
          key={i}
          className="inline-block opacity-0"
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ));
    }
    return text.split(" ").map((word, i) => (
      <span key={i} className="inline-block opacity-0 mr-2">
        {word}
      </span>
    ));
  }, [text, splitType]);

  useEffect(() => {
    if (!containerRef.current || hasAnimated.current) return;
    hasAnimated.current = true;

    const elements = containerRef.current.querySelectorAll("span");

    gsap.fromTo(
      elements,
      {
        opacity: 0,
        y: 50,
        rotateX: -90,
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration,
        stagger,
        delay,
        ease,
        onComplete,
      }
    );
  }, [delay, duration, stagger, ease, onComplete]);

  return (
    <div
      ref={containerRef}
      className={`font-heading ${className}`}
      style={{ perspective: "1000px" }}
    >
      {splitIntoElements()}
    </div>
  );
};

export default SplitText;
