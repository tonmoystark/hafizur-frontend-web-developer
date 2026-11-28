import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const BEAM_PATHS = [
  "M-220 40 C 120 120, 320 260, 620 220 C 920 180, 1140 310, 1560 440",
  "M-180 120 C 160 200, 380 310, 680 270 C 980 230, 1200 350, 1600 490",
  "M-140 200 C 200 280, 440 360, 740 320 C 1040 280, 1260 400, 1640 540",
  "M-260 -20 C 80 80, 280 210, 580 175 C 880 140, 1100 265, 1520 390",
  "M-100 290 C 260 350, 500 410, 820 365 C 1120 325, 1340 445, 1680 590",
  "M-240 80 C 180 155, 420 285, 720 245 C 1020 205, 1240 330, 1620 465",
];

export function BackgroundBeams({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {BEAM_PATHS.map((_, idx) => (
            <motion.linearGradient
              key={`beam-grad-${idx}`}
              id={`warm-beam-${idx}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{
                x1: ["0%", "100%"],
                x2: ["-18%", "82%"],
                y1: ["0%", "65%"],
                y2: ["-10%", "55%"],
              }}
              transition={{
                duration: 9 + idx * 1.8,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
                delay: idx * 1.1,
              }}
            >
              <stop offset="0%" stopColor="#2347C5" stopOpacity="0" />
              <stop offset="45%" stopColor="#2347C5" stopOpacity="0.26" />
              <stop offset="68%" stopColor="#181715" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#181715" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>

        {/* Quiet static architectural paths */}
        {BEAM_PATHS.map((d, idx) => (
          <g key={`beam-path-${idx}`}>
            <path
              d={d}
              stroke="rgba(24, 23, 21, 0.05)"
              strokeWidth="1"
            />
            <path
              d={d}
              stroke={`url(#warm-beam-${idx})`}
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
