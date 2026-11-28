import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "../../lib/utils";

export function TracingBeam({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(420);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });

  useEffect(() => {
    const updateHeight = () => {
      if (contentRef.current) {
        setSvgHeight(contentRef.current.offsetHeight);
      }
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    if (contentRef.current) {
      observer.observe(contentRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [32, svgHeight]),
    { stiffness: 320, damping: 42 }
  );
  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [32, Math.max(80, svgHeight - 140)]),
    { stiffness: 320, damping: 42 }
  );

  return (
    <div ref={ref} className={cn("relative w-full pl-8 sm:pl-10", className)}>
      {/* Minimalist Tracing Beam Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-0 flex flex-col items-center"
      >
        <div className="flex h-4 w-4 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]">
          <div className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        </div>

        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className="block"
          aria-hidden="true"
        >
          <path
            d={`M 10 0 V ${svgHeight}`}
            fill="none"
            stroke="rgba(24, 23, 21, 0.12)"
            strokeWidth="1.25"
          />
          <motion.path
            d={`M 10 0 V ${svgHeight}`}
            fill="none"
            stroke="url(#minimal-tracing-beam-gradient)"
            strokeWidth="2"
          />
          <defs>
            <motion.linearGradient
              id="minimal-tracing-beam-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop stopColor="#2563EB" stopOpacity="0" />
              <stop offset="0.25" stopColor="#2563EB" />
              <stop offset="0.65" stopColor="#F97316" />
              <stop offset="1" stopColor="#F97316" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>

      <div ref={contentRef}>{children}</div>
    </div>
  );
}
