import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lens } from "../ui/Lens";
import { CardSpotlight } from "../ui/CardSpotlight";
import { MovingBorderFrame } from "../ui/MovingBorder";
import { ProjectText, type ProjectFilter } from "./ProjectText";
import pro1 from "../../assets/pro1.webp";
import pro2 from "../../assets/pro2.webp";
import pro3 from "../../assets/pro3.webp";
import pro4 from "../../assets/pro4.webp";
import pro5 from "../../assets/pro5.webp";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  KeyRound,
  Pause,
  Play,
} from "lucide-react";

interface DemoCredential {
  role: string;
  detail: string;
}

interface ProjectContainerProps {
  image: string;
  title: string;
  description: string;
  stack: string[];
  liveLink: string;
  githubLink: string;
  domain: string;
  category: string;
  credentials?: DemoCredential[];
}

const ProjectData: ProjectContainerProps[] = [
  {
    image: pro1,
    title: "Task Flow Management App",
    category: "Role-based dashboard",
    description:
      "A task management system with role-based dashboards where admins assign tasks and employees track progress.",
    credentials: [
      { role: "Admin", detail: "admin / admin" },
      { role: "Employee", detail: "tonmoy@company.com / 123" },
    ],
    stack: ["React", "TailwindCSS", "Context API"],
    liveLink: "https://task-flow-employee-task-manager.vercel.app/",
    githubLink:
      "https://github.com/tonmoystark/task-flow-employee-task-manager",
    domain: "task-flow-employee-task-manager.vercel.app",
  },
  {
    image: pro2,
    title: "Mood Tracking App",
    category: "Personal analytics UI",
    description:
      "A calm interface to log daily moods and sleep patterns for better self-reflection.",
    credentials: [
      { role: "Demo login", detail: "tonmoy.a009@gmail.com / Tonmoy123@" },
    ],
    stack: ["HTML", "TailwindCSS", "JavaScript"],
    liveLink: "https://mood-tracking-ui.vercel.app/",
    githubLink: "https://github.com/tonmoystark/mood-tracking-ui",
    domain: "mood-tracking-ui.vercel.app",
  },
  {
    image: pro3,
    title: "Bookmark Manager App",
    category: "Productivity utility",
    description:
      "A bookmark manager to organize, search, and categorize saved links with tag filters.",
    credentials: [
      { role: "Demo login", detail: "tonmoy.a009@gmail.com / Tonmoy123" },
    ],
    stack: ["HTML", "TailwindCSS", "JavaScript"],
    liveLink: "https://bookmark-manager-weld.vercel.app/",
    githubLink: "https://github.com/tonmoystark/bookmark-manager",
    domain: "bookmark-manager-weld.vercel.app",
  },
  {
    image: pro4,
    title: "Frontend Developer Portfolio",
    category: "Personal site",
    description:
      "A responsive personal portfolio website built to showcase projects and experience.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://tonmoystark.github.io/FrontEnd-Developer-Tonmoy/",
    githubLink: "https://github.com/tonmoystark/FrontEnd-Developer-Tonmoy",
    domain: "tonmoystark.github.io/FrontEnd-Developer-Tonmoy",
  },
  {
    image: pro5,
    title: "Quiz App",
    category: "Interactive assessment",
    description:
      "An interactive quiz application with instant feedback and score display.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://tonmoystark.github.io/quiz-app/",
    githubLink: "https://github.com/tonmoystark/quiz-app",
    domain: "tonmoystark.github.io/quiz-app",
  },
];

const PANEL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ProjectContainer() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [dialRotation, setDialRotation] = useState<number>(0);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [isHoveringDial, setIsHoveringDial] = useState<boolean>(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return ProjectData;
    if (activeFilter === "Demo") {
      return ProjectData.filter((p) => Boolean(p.credentials?.length));
    }
    return ProjectData.filter((p) => p.stack.includes(activeFilter));
  }, [activeFilter]);

  const count = filteredProjects.length;
  const safeIndex = count > 0 ? selectedIndex % count : 0;
  const activeProject = filteredProjects[safeIndex] ?? ProjectData[0];

  const handleFilterChange = useCallback((nextFilter: ProjectFilter) => {
    setActiveFilter(nextFilter);
    setSelectedIndex(0);
    setDialRotation(0);
  }, []);

  // Rotate dial via shortest angular delta so 05 -> 01 advances smoothly
  const selectProject = useCallback(
    (targetIdx: number) => {
      if (count <= 1) {
        setSelectedIndex(0);
        return;
      }
      const normalizedTarget = ((targetIdx % count) + count) % count;
      const stepAngle = 360 / count;
      let indexDelta = normalizedTarget - safeIndex;
      if (indexDelta > count / 2) indexDelta -= count;
      if (indexDelta < -count / 2) indexDelta += count;

      setSelectedIndex(normalizedTarget);
      setDialRotation((prev) => prev - indexDelta * stepAngle);
    },
    [count, safeIndex]
  );

  // Gentle auto-rotation every 4.5s (pauses on hover, reduced-motion, or manual pause)
  useEffect(() => {
    if (!isAutoRotating || isHoveringDial || count <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      selectProject(safeIndex + 1);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isAutoRotating, isHoveringDial, count, safeIndex, selectProject]);

  const originalIndex = ProjectData.findIndex(
    (p) => p.title === activeProject.title
  );
  const activePlateNum = String(originalIndex + 1).padStart(2, "0");

  // Orbital radius scaled cleanly for mobile & desktop via CSS custom property
  const stepAngle = count > 0 ? 360 / count : 360;

  return (
    <div>
      <ProjectText
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        visibleCount={filteredProjects.length}
        totalCount={ProjectData.length}
      />

      {/* Split Layout: Left Rotating Project Dial + Right Detailed Project Showcase */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN: Rotating Orbital Project Bar */}
        <div
          onMouseEnter={() => setIsHoveringDial(true)}
          onMouseLeave={() => setIsHoveringDial(false)}
          className="flex flex-col items-center lg:col-span-5"
        >
          {/* Rotating Dial Stage */}
          <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[410px] lg:w-[410px]">
            {/* Ambient Cobalt-Coral Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full opacity-55 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(249,115,22,0.08) 55%, transparent 75%)",
              }}
            />

            {/* Slowly Rotating Outer Precision Calibration Ring (SVG) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, ease: "linear", repeat: Infinity }}
              className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:animate-none"
            >
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke="var(--hairline-strong)"
                strokeWidth="1"
                strokeDasharray="3 9"
              />
              {Array.from({ length: 36 }, (_, tick) => {
                const rad = (tick * 10 * Math.PI) / 180;
                const inner = tick % 3 === 0 ? 174 : 180;
                const outer = 186;
                return (
                  <line
                    key={tick}
                    x1={200 + Math.cos(rad) * inner}
                    y1={200 + Math.sin(rad) * inner}
                    x2={200 + Math.cos(rad) * outer}
                    y2={200 + Math.sin(rad) * outer}
                    stroke={
                      tick % 9 === 0
                        ? "var(--accent)"
                        : "var(--hairline-strong)"
                    }
                    strokeWidth={tick % 9 === 0 ? "1.6" : "1"}
                    strokeOpacity={tick % 9 === 0 ? "0.75" : "0.7"}
                  />
                );
              })}
            </motion.svg>

            {/* Static Inner Architectural Track Circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[244px] w-[244px] rounded-full border border-[var(--hairline-strong)] sm:h-[292px] sm:w-[292px] lg:h-[316px] lg:w-[316px]"
            />

            {/* Fixed 3-O'Clock Active Focal Pointer (points directly toward Right Detail Panel) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 items-center gap-1 lg:flex"
            >
              <span className="h-[2px] w-4 rounded-full bg-[var(--accent)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-warm)] shadow-[0_0_10px_rgba(249,115,22,0.75)]" />
            </div>

            {/* Rotating Bar Assembly carrying all Project Nodes */}
            <motion.div
              animate={{ rotate: dialRotation }}
              transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.9 }}
              className="relative z-10 h-full w-full [--orbit-r:122px] sm:[--orbit-r:146px] lg:[--orbit-r:158px]"
            >
              {/* Rotating Radial Spoke Lines to Every Project */}
              {filteredProjects.map((project, idx) => {
                const angle = idx * stepAngle;
                const isSelected = idx === safeIndex;
                return (
                  <div
                    key={`spoke-${project.title}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 origin-left"
                    style={{
                      width: "var(--orbit-r)",
                      transform: `translateY(-50%) rotate(${angle}deg)`,
                    }}
                  >
                    <div
                      className={`h-px w-full transition-colors duration-300 ${
                        isSelected
                          ? "bg-gradient-to-r from-[var(--accent)] via-[var(--accent)] to-[var(--accent-warm)]"
                          : "bg-[var(--hairline)]"
                      }`}
                    />
                  </div>
                );
              })}

              {/* Project Nodes Orbiting Around the Rotating Bar */}
              {filteredProjects.map((project, idx) => {
                const angle = idx * stepAngle;
                const origIdx = ProjectData.findIndex(
                  (p) => p.title === project.title
                );
                const num = String(origIdx + 1).padStart(2, "0");
                const isSelected = idx === safeIndex;

                return (
                  <div
                    key={project.title}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(var(--orbit-r)) rotate(${-angle}deg)`,
                    }}
                  >
                    {/* Counter-rotate so thumbnail & number always remain perfectly upright */}
                    <motion.button
                      type="button"
                      onClick={() => selectProject(idx)}
                      animate={{ rotate: -dialRotation }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 20,
                        mass: 0.9,
                      }}
                      aria-label={`Select project ${num}: ${project.title}`}
                      aria-pressed={isSelected}
                      className={`group relative flex flex-col items-center justify-center rounded-2xl border p-1.5 transition-[border-color,background-color,box-shadow,transform] duration-200 ${
                        isSelected
                          ? "z-30 scale-110 border-[var(--accent)] bg-[var(--surface)] shadow-[0_10px_28px_rgba(37,99,235,0.28)]"
                          : "z-10 border-[var(--hairline-strong)] bg-[var(--surface)]/95 opacity-85 hover:scale-105 hover:border-[var(--accent)] hover:opacity-100"
                      }`}
                    >
                      <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-[var(--bg-deep)] sm:h-14 sm:w-20">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                        <span
                          className={`absolute top-1 left-1 rounded px-1 py-0.2 font-mono-tabular text-[9px] font-medium ${
                            isSelected
                              ? "bg-[var(--accent)] text-white"
                              : "bg-[var(--bg)]/85 text-[var(--ink)]"
                          }`}
                        >
                          {num}
                        </span>
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>

            {/* Center Hub Readout */}
            <div className="pointer-events-none absolute z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/95 px-3 text-center shadow-[0_8px_28px_rgba(15,23,42,0.08)] backdrop-blur-md dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)] sm:h-32 sm:w-32">
              <span className="font-mono-tabular text-[10px] text-[var(--accent)]">
                {activePlateNum} / {String(ProjectData.length).padStart(2, "0")}
              </span>
              <p className="mt-1 line-clamp-2 font-display text-xs leading-tight font-normal text-[var(--ink)] sm:text-sm">
                {activeProject.title}
              </p>
              <span className="mt-1.5 h-1 w-6 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-warm)]" />
            </div>
          </div>

          {/* Interactive Dial Controls & Quick Project Rail */}
          <div className="mt-6 flex w-full max-w-[380px] flex-col gap-3">
            <div className="flex items-center justify-between rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] px-3 py-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => selectProject(safeIndex - 1)}
                  disabled={count <= 1}
                  aria-label="Previous project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40"
                >
                  <ChevronLeft size={16} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => selectProject(safeIndex + 1)}
                  disabled={count <= 1}
                  aria-label="Next project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40"
                >
                  <ChevronRight size={16} strokeWidth={1.6} />
                </button>
              </div>

              <span className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                {isHoveringDial
                  ? "Paused on hover"
                  : isAutoRotating && count > 1
                    ? "Auto-rotating"
                    : "Manual mode"}
              </span>

              <button
                type="button"
                onClick={() => setIsAutoRotating((prev) => !prev)}
                disabled={count <= 1}
                aria-label={
                  isAutoRotating ? "Pause auto rotation" : "Play auto rotation"
                }
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] px-2.5 font-mono-tabular text-[11px] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40"
              >
                {isAutoRotating ? (
                  <>
                    <Pause size={12} strokeWidth={1.7} />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play size={12} strokeWidth={1.7} />
                    <span>Orbit</span>
                  </>
                )}
              </button>
            </div>

            {/* Compact Clickable Project Index Strip */}
            <div className="flex flex-wrap justify-center gap-1.5">
              {filteredProjects.map((project, idx) => {
                const origIdx = ProjectData.findIndex(
                  (p) => p.title === project.title
                );
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => selectProject(idx)}
                    className={`rounded-lg border px-2.5 py-1 font-mono-tabular text-[11px] transition-colors duration-150 ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_2px_10px_rgba(37,99,235,0.25)]"
                        : "border-[var(--hairline-strong)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {String(origIdx + 1).padStart(2, "0")} ·{" "}
                    {project.title.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Detailed Info of the Selected Project */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.title}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.34, ease: PANEL_EASE }}
            >
              <CardSpotlight
                radius={340}
                className="overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg)] shadow-[0_14px_40px_rgba(15,23,42,0.07)] dark:shadow-[0_20px_56px_rgba(0,0,0,0.5)]"
              >
                {/* Top Meta Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-2.5 font-mono-tabular text-xs">
                    <span className="font-medium text-[var(--accent)]">
                      {activePlateNum}
                    </span>
                    <span aria-hidden="true" className="text-[var(--ink-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--ink-secondary)]">
                      {activeProject.category}
                    </span>
                  </div>

                  {activeProject.credentials ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[#047857] dark:border-[#065f46] dark:bg-[#064e3b]/60 dark:text-[#6ee7b7]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--positive)]" />
                      Demo available
                    </span>
                  ) : (
                    <span className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                      Public web app
                    </span>
                  )}
                </div>

                {/* Browser Preview Frame with Preserved Lens Zoom */}
                <div className="border-b border-[var(--hairline)] bg-[var(--bg-deep)] p-4 sm:p-5">
                  <div className="overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
                    <div className="flex h-8 items-center justify-between border-b border-[var(--hairline)] bg-[var(--bg)] px-3">
                      <div
                        className="flex items-center gap-1.5"
                        aria-hidden="true"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#ef4444]/65" />
                        <span className="h-2 w-2 rounded-full bg-[#f59e0b]/65" />
                        <span className="h-2 w-2 rounded-full bg-[#10b981]/65" />
                      </div>
                      <span className="max-w-[74%] truncate font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                        {activeProject.domain}
                      </span>
                    </div>

                    <Lens
                      zoomFactor={1.85}
                      lensSize={135}
                      isStatic={false}
                      ariaLabel={`Zoom preview of ${activeProject.title}`}
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--bg-deep)]">
                        <img
                          src={activeProject.image}
                          alt={activeProject.title}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </Lens>
                  </div>
                </div>

                {/* Detailed Specification Body */}
                <div className="space-y-5 p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-2xl font-normal leading-tight tracking-[-0.015em] text-[var(--ink)] sm:text-3xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Structured Demo Credentials (preserved intact) */}
                  {activeProject.credentials && (
                    <div className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)] p-4">
                      <div className="mb-2 flex items-center gap-1.5 font-mono-tabular text-xs font-medium text-[var(--accent)]">
                        <KeyRound size={13} strokeWidth={1.6} />
                        <span>Demo credentials</span>
                      </div>
                      <div className="divide-y divide-[var(--hairline)]">
                        {activeProject.credentials.map((item) => (
                          <div
                            key={item.role}
                            className="flex flex-col gap-0.5 py-1.5 first:pt-0 last:pb-0 font-mono-tabular text-xs sm:flex-row sm:items-baseline sm:justify-between"
                          >
                            <span className="text-[var(--ink-secondary)]">
                              {item.role}
                            </span>
                            <span className="break-all text-[var(--ink)] sm:text-right">
                              {item.detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Stack Pills */}
                  <div>
                    <p className="mb-2 font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                      Tech stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#dbeafe] bg-[#eff6ff] px-2.5 py-1 font-mono-tabular text-xs font-medium text-[#1d4ed8] dark:border-[#1e3a8a]/60 dark:bg-[#1e3a8a]/30 dark:text-[#93c5fd]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Primary & Secondary Action Links */}
                  <div className="flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-5">
                    <a
                      href={activeProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[140px] rounded-[10px] transition-transform duration-150 active:scale-[0.98]"
                    >
                      <MovingBorderFrame
                        duration={3200}
                        containerClassName="w-full"
                        className="h-11 gap-2 border-0 bg-[var(--accent)] text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                      >
                        <span>Launch live site</span>
                        <ArrowUpRight size={16} strokeWidth={1.6} />
                      </MovingBorderFrame>
                    </a>

                    <a
                      href={activeProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 min-w-[140px] items-center justify-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                    >
                      <Code2
                        size={16}
                        strokeWidth={1.6}
                        className="text-[var(--ink-secondary)]"
                      />
                      <span>Source code</span>
                    </a>
                  </div>
                </div>
              </CardSpotlight>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
