import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import {
  SiClerk,
  SiCss3,
  SiExpress,
  SiFramer,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiSass,
} from "react-icons/si";

function BetterAuthIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3 4h6v6H3V4zm0 10h6v6H3v-6zm12-10h6v6h-6V4zm-6 6h6v4H9v-4zm6 4h6v6h-6v-6z" />
    </svg>
  );
}

interface StackIconSpec {
  name: string;
  color: string;
  icon: ReactNode;
}

const STACK_ICONS: StackIconSpec[] = [
  { name: "HTML", color: "#E34F26", icon: <SiHtml5 /> },
  { name: "CSS", color: "#1572B6", icon: <SiCss3 /> },
  { name: "JavaScript", color: "#CA8A04", icon: <SiJavascript /> },
  { name: "Sass", color: "#CC6699", icon: <SiSass /> },
  { name: "React", color: "#0EA5E9", icon: <SiReact /> },
  { name: "GSAP", color: "#65A30D", icon: <SiGreensock /> },
  { name: "Motion", color: "#2563EB", icon: <SiFramer /> },
  { name: "TanStack", color: "#EF4444", icon: <SiReactquery /> },
  { name: "Next.js", color: "#0F172A", icon: <SiNextdotjs /> },
  { name: "Express", color: "#334155", icon: <SiExpress /> },
  { name: "Node.js", color: "#16A34A", icon: <SiNodedotjs /> },
  { name: "MongoDB", color: "#15803D", icon: <SiMongodb /> },
  { name: "PostgreSQL", color: "#2563EB", icon: <SiPostgresql /> },
  { name: "Prisma", color: "#0F172A", icon: <SiPrisma /> },
  { name: "Clerk", color: "#6C47FF", icon: <SiClerk /> },
  { name: "Better-Auth", color: "#1E293B", icon: <BetterAuthIcon /> },
];

// Deterministic falling lanes covering all 16 stack icons plus balanced repeats
const FALLING_DROPS = [
  { iconIdx: 0, left: "4%", size: 26, duration: 17, delay: -2, drift: 22, opacity: 0.34, r0: -12, r1: 10, r2: -8 },
  { iconIdx: 1, left: "10%", size: 22, duration: 21, delay: -9, drift: -18, opacity: 0.28, r0: 8, r1: -10, r2: 12 },
  { iconIdx: 2, left: "16%", size: 28, duration: 15, delay: -5, drift: 16, opacity: 0.38, r0: -8, r1: 12, r2: -6 },
  { iconIdx: 3, left: "22%", size: 24, duration: 19, delay: -14, drift: -20, opacity: 0.3, r0: 10, r1: -8, r2: 10 },
  { iconIdx: 4, left: "28%", size: 32, duration: 16, delay: -3, drift: 24, opacity: 0.4, r0: -14, r1: 14, r2: -10 },
  { iconIdx: 5, left: "34%", size: 25, duration: 22, delay: -11, drift: -16, opacity: 0.32, r0: 6, r1: -12, r2: 8 },
  { iconIdx: 6, left: "40%", size: 24, duration: 18, delay: -7, drift: 20, opacity: 0.32, r0: -10, r1: 8, r2: -12 },
  { iconIdx: 7, left: "46%", size: 27, duration: 20, delay: -16, drift: -22, opacity: 0.34, r0: 12, r1: -10, r2: 6 },
  { iconIdx: 8, left: "52%", size: 26, duration: 16, delay: -4, drift: 18, opacity: 0.3, r0: -8, r1: 10, r2: -8 },
  { iconIdx: 9, left: "58%", size: 23, duration: 23, delay: -12, drift: -18, opacity: 0.28, r0: 8, r1: -8, r2: 10 },
  { iconIdx: 10, left: "64%", size: 29, duration: 15, delay: -6, drift: 22, opacity: 0.36, r0: -12, r1: 10, r2: -10 },
  { iconIdx: 11, left: "70%", size: 26, duration: 19, delay: -15, drift: -20, opacity: 0.34, r0: 10, r1: -12, r2: 8 },
  { iconIdx: 12, left: "76%", size: 27, duration: 17, delay: -1, drift: 16, opacity: 0.34, r0: -6, r1: 12, r2: -8 },
  { iconIdx: 13, left: "82%", size: 25, duration: 21, delay: -10, drift: -16, opacity: 0.3, r0: 12, r1: -8, r2: 10 },
  { iconIdx: 14, left: "88%", size: 26, duration: 16, delay: -8, drift: 20, opacity: 0.35, r0: -10, r1: 10, r2: -12 },
  { iconIdx: 15, left: "94%", size: 24, duration: 20, delay: -13, drift: -18, opacity: 0.3, r0: 8, r1: -10, r2: 8 },
  // Second wave for continuous coverage across tall section
  { iconIdx: 4, left: "8%", size: 22, duration: 24, delay: -18, drift: 15, opacity: 0.26, r0: -10, r1: 8, r2: -6 },
  { iconIdx: 8, left: "25%", size: 22, duration: 22, delay: -19, drift: -14, opacity: 0.24, r0: 8, r1: -10, r2: 6 },
  { iconIdx: 14, left: "44%", size: 22, duration: 23, delay: -2, drift: 16, opacity: 0.28, r0: -8, r1: 12, r2: -8 },
  { iconIdx: 12, left: "62%", size: 22, duration: 21, delay: -17, drift: -18, opacity: 0.26, r0: 10, r1: -8, r2: 10 },
  { iconIdx: 7, left: "79%", size: 23, duration: 22, delay: -14, drift: 14, opacity: 0.28, r0: -12, r1: 8, r2: -10 },
  { iconIdx: 15, left: "91%", size: 22, duration: 24, delay: -4, drift: -15, opacity: 0.24, r0: 6, r1: -10, r2: 8 },
];

interface Snowball {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
}

export default function SnowfallBackground() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dark Theme Canvas: Falling Snowballs
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = wrap.clientWidth || window.innerWidth;
    let height = wrap.clientHeight || 800;
    let isDark = document.documentElement.classList.contains("dark");
    let isInView = true;
    let rafId = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createSnowballs = (w: number, h: number): Snowball[] => {
      const count = Math.max(38, Math.min(82, Math.floor((w * h) / 19000)));
      return Array.from({ length: count }, () => {
        const depth = Math.random();
        const radius = 2 + depth * 5.2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius,
          speedY: 0.35 + depth * 0.95,
          driftX: (Math.random() - 0.5) * 0.28,
          swayAmp: 0.25 + depth * 0.65,
          swaySpeed: 0.4 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.24 + depth * 0.52,
        };
      });
    };

    let snowballs = createSnowballs(width, height);

    const resize = () => {
      width = wrap.clientWidth || window.innerWidth;
      height = wrap.clientHeight || 1600;
      wrap.style.setProperty("--fall-mid", `${Math.round(height * 0.5)}px`);
      wrap.style.setProperty("--fall-end", `${Math.round(height + 80)}px`);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      snowballs = createSnowballs(width, height);
    };

    resize();

    const drawSnow = (timeSec: number, stepPhysics: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (!isDark) return;

      for (let i = 0; i < snowballs.length; i++) {
        const s = snowballs[i];

        if (stepPhysics) {
          s.y += s.speedY;
          s.x +=
            s.driftX +
            Math.sin(timeSec * s.swaySpeed + s.phase) * s.swayAmp * 0.35;

          if (s.y - s.radius > height) {
            s.y = -s.radius * 2;
            s.x = Math.random() * width;
          }
          if (s.x - s.radius > width) {
            s.x = -s.radius;
          } else if (s.x + s.radius < 0) {
            s.x = width + s.radius;
          }
        }

        const grad = ctx.createRadialGradient(
          s.x - s.radius * 0.25,
          s.y - s.radius * 0.25,
          s.radius * 0.1,
          s.x,
          s.y,
          s.radius
        );
        grad.addColorStop(
          0,
          `rgba(255, 255, 255, ${Math.min(0.95, s.opacity + 0.18)})`
        );
        grad.addColorStop(0.55, `rgba(220, 227, 238, ${s.opacity * 0.8})`);
        grad.addColorStop(1, "rgba(147, 197, 253, 0)");

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    const startTime = performance.now();

    const loop = (now: number) => {
      if (!isInView || !isDark) {
        rafId = 0;
        return;
      }
      const timeSec = (now - startTime) * 0.001;
      drawSnow(timeSec, true);
      rafId = window.requestAnimationFrame(loop);
    };

    if (isDark) {
      if (prefersReducedMotion) {
        drawSnow(0, false);
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (!isDark) {
        ctx.clearRect(0, 0, width, height);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (isInView) {
        if (prefersReducedMotion) {
          drawSnow(0, false);
        } else if (!rafId) {
          rafId = window.requestAnimationFrame(loop);
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (isDark && prefersReducedMotion) drawSnow(0, false);
    });
    resizeObserver.observe(wrap);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView && isDark && !prefersReducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(loop);
        }
      },
      { rootMargin: "100px 0px" }
    );
    intersectionObserver.observe(wrap);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Dark Theme: Snowballs Canvas */}
      <canvas ref={canvasRef} className="hidden h-full w-full dark:block" />

      {/* Light Theme: Falling Stack Icons */}
      <div className="relative h-full w-full dark:hidden">
        {FALLING_DROPS.map((drop, idx) => {
          const spec = STACK_ICONS[drop.iconIdx];
          const style = {
            left: drop.left,
            top: 0,
            color: spec.color,
            fontSize: `${drop.size}px`,
            animationName: "stack-fall",
            animationDuration: `${drop.duration}s`,
            animationDelay: `${drop.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            "--drift-x": `${drop.drift}px`,
            "--icon-opacity": drop.opacity,
            "--rot-start": `${drop.r0}deg`,
            "--rot-mid": `${drop.r1}deg`,
            "--rot-end": `${drop.r2}deg`,
          } as CSSProperties;

          return (
            <span
              key={`${spec.name}-${idx}`}
              title={spec.name}
              style={style}
              className="absolute flex items-center justify-center rounded-xl border border-slate-900/[0.06] bg-white/75 p-2 shadow-[0_4px_14px_rgba(15,23,42,0.06)] will-change-transform motion-reduce:hidden"
            >
              {spec.icon}
            </span>
          );
        })}
      </div>
    </div>
  );
}
