import { motion } from "framer-motion";

export type ProjectFilter = "All" | "React" | "JavaScript" | "Demo";

interface ProjectTextProps {
  activeFilter?: ProjectFilter;
  onFilterChange?: (filter: ProjectFilter) => void;
  visibleCount?: number;
  totalCount?: number;
}

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "All", label: "All work" },
  { id: "React", label: "React" },
  { id: "JavaScript", label: "JavaScript" },
  { id: "Demo", label: "Live demo" },
];

export function ProjectText({
  activeFilter = "All",
  onFilterChange,
  visibleCount = 5,
  totalCount = 5,
}: ProjectTextProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--hairline)] pb-6 lg:mb-12 lg:flex-row lg:items-end">
      <div>
        <div className="flex items-center gap-3 font-mono-tabular text-xs">
          <span className="text-[var(--accent)]">03 · Selected work</span>
          <span aria-hidden="true" className="text-[var(--ink-muted)]">/</span>
          <span className="text-[var(--ink-muted)]">
            {String(visibleCount).padStart(2, "0")} of{" "}
            {String(totalCount).padStart(2, "0")} shown
          </span>
        </div>
        <h2 className="mt-2 font-display text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl lg:text-[44px]">
          Featured projects
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)]">
          Interactive web applications built with React, Tailwind CSS, and
          JavaScript. Hover any card for 3D depth or inspect screenshots with
          the zoom lens.
        </p>
      </div>

      {/* Aceternity Animated Tabs Filter */}
      <div
        role="tablist"
        aria-label="Filter projects"
        className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] p-1"
      >
        {FILTERS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange?.(tab.id)}
              className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? "text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(24,23,21,0.05)]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
