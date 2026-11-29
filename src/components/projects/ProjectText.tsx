import { AnimatePresence, motion } from "framer-motion";

export type ProjectFilter = "All" | "FullStack" | "React" | "JavaScript";

interface ProjectTextProps {
  activeFilter?: ProjectFilter;
  onFilterChange?: (filter: ProjectFilter) => void;
  visibleCount?: number;
  totalCount?: number;
  counts?: Record<ProjectFilter, number>;
}

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "All", label: "All work" },
  { id: "FullStack", label: "Full-Stack" },
  { id: "React", label: "React" },
  { id: "JavaScript", label: "JavaScript" },
];

export function ProjectText({
  activeFilter = "All",
  onFilterChange,
  visibleCount = 7,
  totalCount = 7,
  counts = { All: 7, FullStack: 2, React: 3, JavaScript: 4 },
}: ProjectTextProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--hairline)] pb-6 lg:mb-12 lg:flex-row lg:items-end">
      <div>
        <div className="flex items-center gap-2.5 font-mono-tabular text-xs">
          <span className="text-[var(--accent)]">03 · Selected work</span>
          <span aria-hidden="true" className="text-[var(--ink-muted)]">/</span>
          <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
            <span className="relative inline-flex h-4 w-5 items-center justify-center overflow-hidden text-[var(--ink)]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={visibleCount}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute font-medium"
                >
                  {String(visibleCount).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>of {String(totalCount).padStart(2, "0")} shown</span>
          </span>
        </div>

        <h2 className="mt-2 font-display text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl lg:text-[44px]">
          Featured projects
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)]">
          Rotate through shipped full-stack and frontend applications on the
          left dial to inspect each project&apos;s preview, stack, and links.
        </p>
      </div>

      {/* Precision Kinetic Switchbar */}
      <div
        role="tablist"
        aria-label="Filter projects"
        className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] p-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:shadow-none"
      >
        {FILTERS.map((tab) => {
          const isActive = activeFilter === tab.id;
          const tabCount = counts[tab.id];
          return (
            <motion.button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              whileTap={{ scale: 0.96 }}
              onClick={() => onFilterChange?.(tab.id)}
              className={`relative inline-flex items-center gap-2 overflow-hidden rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? "text-white"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-tab"
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 26,
                    mass: 0.85,
                  }}
                  className="absolute inset-0 overflow-hidden rounded-lg bg-[var(--accent)] shadow-[0_4px_14px_rgba(37,99,235,0.3)]"
                >
                  {/* One-shot warm-to-white light glint across active capsule */}
                  <motion.span
                    key={`glint-${activeFilter}`}
                    initial={{ x: "-120%" }}
                    animate={{ x: "180%" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                </motion.span>
              )}

              <span className="relative z-10 flex items-center gap-1.5">
                {isActive && (
                  <motion.span
                    layoutId="project-filter-dot"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]"
                  />
                )}
                <span>{tab.label}</span>
              </span>

              <span
                className={`relative z-10 rounded px-1 py-0.2 font-mono-tabular text-[10px] transition-colors duration-150 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[var(--surface-raised)] text-[var(--ink-muted)]"
                }`}
              >
                {String(tabCount).padStart(2, "0")}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
