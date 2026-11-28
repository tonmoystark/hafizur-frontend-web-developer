import React, { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "../../lib/utils";

interface CardSpotlightProps {
  children: React.ReactNode;
  radius?: number;
  className?: string;
}

export function CardSpotlight({
  children,
  radius = 300,
  className,
}: CardSpotlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.10), rgba(249, 115, 22, 0.04) 45%, transparent 76%)`;
  const dotMask = useMotionTemplate`radial-gradient(${radius * 0.8}px circle at ${mouseX}px ${mouseY}px, white, transparent 76%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={cn("group/spotlight relative overflow-hidden", className)}
    >
      {/* Whisper-soft studio highlight following pointer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: spotlightBg,
          opacity: isHovering ? 1 : 0,
        }}
      />

      {/* Minimalist dot texture revealed subtly on hover */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          backgroundImage:
            "radial-gradient(var(--spotlight-dot) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage: dotMask,
          WebkitMaskImage: dotMask,
          opacity: isHovering ? 0.5 : 0,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
