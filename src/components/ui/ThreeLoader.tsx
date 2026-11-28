import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface ThreeLoaderProps {
  onRevealStart?: () => void;
  onComplete: () => void;
}

const SHUTTER_COUNT = 5;
const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const CONTENT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ThreeLoader({ onRevealStart, onComplete }: ThreeLoaderProps) {
  const exitingRef = useRef<boolean>(false);
  const doneCalledRef = useRef<boolean>(false);

  const [progress, setProgress] = useState<number>(0);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setProgress(100);
    setIsExiting(true);
    onRevealStart?.();
  }, [onRevealStart]);

  const finishLoader = useCallback(() => {
    if (doneCalledRef.current) return;
    doneCalledRef.current = true;
    document.body.style.overflow = "";
    onComplete();
  }, [onComplete]);

  // Lock body scroll while active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Fast, smooth 1.1s progress curve (300ms for reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const totalDuration = prefersReducedMotion ? 300 : 1100;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer = 0;

    const tick = (now: number) => {
      if (exitingRef.current) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(
          () => triggerExit(),
          prefersReducedMotion ? 50 : 140
        );
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, [triggerExit]);

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden text-[var(--ink)]"
    >
      {/* 5 Staggered Architectural Shutter Panels (peel left-to-right upward) */}
      <div
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 flex"
      >
        {Array.from({ length: SHUTTER_COUNT }, (_, idx) => {
          const isLast = idx === SHUTTER_COUNT - 1;
          return (
            <motion.div
              key={idx}
              initial={{ y: "0%" }}
              animate={isExiting ? { y: "-104%" } : { y: "0%" }}
              transition={{
                duration: 0.72,
                delay: isExiting ? 0.12 + idx * 0.065 : 0,
                ease: SHUTTER_EASE,
              }}
              onAnimationComplete={() => {
                if (isExiting && isLast) finishLoader();
              }}
              className="relative h-full flex-1 border-r border-[rgba(15,23,42,0.06)] bg-[var(--bg-deep)] last:border-r-0 dark:border-[rgba(220,227,238,0.06)]"
            >
              {/* Vivid Cobalt-to-Coral Bottom Edge on Peel */}
              <div
                className={`absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[var(--accent)] to-[var(--accent-warm)] transition-opacity duration-200 ${
                  isExiting ? "opacity-90" : "opacity-0"
                }`}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Simple Centered Studio Mark + Progress Line */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={
          isExiting
            ? { opacity: 0, y: -14 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.3, ease: CONTENT_EASE }}
        className="relative z-10 flex flex-col items-center"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] font-mono-tabular text-sm font-medium text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)]">
          HR
        </span>

        <p className="mt-4 font-display text-2xl font-normal tracking-[-0.015em] text-[var(--ink)]">
          Hafizur Rahman
        </p>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-px w-36 overflow-hidden bg-[var(--hairline-strong)]">
            <div
              className="h-full w-full origin-left bg-[var(--accent)] transition-transform duration-100 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="w-8 text-right font-mono-tabular text-xs text-[var(--ink-muted)]">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </motion.div>
    </div>
  );
}
