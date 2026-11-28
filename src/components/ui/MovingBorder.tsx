import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { cn } from "../../lib/utils";

interface MovingBorderFrameProps {
  children: React.ReactNode;
  duration?: number;
  rx?: string;
  ry?: string;
  containerClassName?: string;
  className?: string;
  borderClassName?: string;
}

function MovingBorderTracer({
  children,
  duration = 3200,
  rx = "10px",
  ry = "10px",
}: {
  children: React.ReactNode;
  duration?: number;
  rx?: string;
  ry?: string;
}) {
  const pathRef = useRef<SVGRectElement | null>(null);
  const progress = useMotionValue<number>(0);

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength();
    if (length) {
      const pxPerMillisecond = length / duration;
      progress.set((time * pxPerMillisecond) % length);
    }
  });

  const x = useTransform(
    progress,
    (val) => pathRef.current?.getPointAtLength(val).x ?? 0
  );
  const y = useTransform(
    progress,
    (val) => pathRef.current?.getPointAtLength(val).y ?? 0
  );

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <rect
          fill="none"
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
          ref={pathRef}
        />
      </svg>
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "inline-block",
          transform,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}

export function MovingBorderFrame({
  children,
  duration = 3400,
  rx = "10px",
  ry = "10px",
  containerClassName,
  className,
  borderClassName,
}: MovingBorderFrameProps) {
  return (
    <div
      className={cn(
        "relative inline-flex overflow-hidden rounded-[10px] p-[1px]",
        containerClassName
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ borderRadius: rx }}
      >
        <MovingBorderTracer duration={duration} rx={rx} ry={ry}>
          <div
            className={cn(
              "h-20 w-20 bg-[radial-gradient(#2563EB_32%,#F97316_58%,transparent_76%)] opacity-90",
              borderClassName
            )}
          />
        </MovingBorderTracer>
      </div>

      <div
        className={cn(
          "relative z-10 flex h-full w-full items-center justify-center rounded-[9px] border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)]",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
