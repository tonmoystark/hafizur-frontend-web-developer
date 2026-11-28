import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Lens } from "../ui/Lens";
import { CardBody, CardContainer, CardItem } from "../ui/3dCard";
import { CardSpotlight } from "../ui/CardSpotlight";
import { MovingBorderFrame } from "../ui/MovingBorder";
import { ProjectText, type ProjectFilter } from "./ProjectText";
import pro1 from "../../assets/pro1.webp";
import pro2 from "../../assets/pro2.webp";
import pro3 from "../../assets/pro3.webp";
import pro4 from "../../assets/pro4.webp";
import pro5 from "../../assets/pro5.webp";
import { ArrowUpRight, Code2, KeyRound, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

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

export function ProjectContainer() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [expandedProject, setExpandedProject] =
    useState<ProjectContainerProps | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return ProjectData;
    if (activeFilter === "Demo") {
      return ProjectData.filter((p) => Boolean(p.credentials?.length));
    }
    return ProjectData.filter((p) => p.stack.includes(activeFilter));
  }, [activeFilter]);

  // Close expandable card on Escape
  useEffect(() => {
    if (!expandedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedProject]);

  // Subtle scrubbed left-to-right GSAP glide on scroll (never hides cards at opacity: 0)
  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-compact-card]",
        gridEl
      );

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: -18 - (idx % 3) * 6 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "top 68%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, gridEl);

    const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [activeFilter]);

  return (
    <div>
      <ProjectText
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        visibleCount={filteredProjects.length}
        totalCount={ProjectData.length}
      />

      {/* Compact 3-Column Aceternity 3D + Focus Cards Grid */}
      <div
        ref={gridRef}
        onMouseLeave={() => setHoveredTitle(null)}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProjects.map((project) => {
          const originalIndex = ProjectData.findIndex(
            (p) => p.title === project.title
          );
          const plateNum = String(originalIndex + 1).padStart(2, "0");
          const isHovered = hoveredTitle === project.title;
          const isDimmed = hoveredTitle !== null && !isHovered;

          return (
            <motion.div
              key={project.title}
              layout
              data-compact-card
              onMouseEnter={() => setHoveredTitle(project.title)}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full transition-opacity duration-250 ${
                isDimmed ? "lg:opacity-60" : "opacity-100"
              }`}
            >
              <CardContainer
                containerClassName="h-full w-full"
                className="h-full"
              >
                <CardBody className="h-full w-full">
                  <CardSpotlight
                    radius={220}
                    className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-[var(--bg)] transition-[border-color,box-shadow] duration-200 ${
                      isHovered
                        ? "border-[rgba(35,71,197,0.35)] shadow-[0_14px_36px_rgba(24,23,21,0.08)]"
                        : "border-[var(--hairline-strong)] shadow-[0_1px_2px_rgba(24,23,21,0.03)]"
                    }`}
                  >
                    {/* Compact Edge-to-Edge Framed Media with Floating Badges */}
                    <div className="p-2.5 pb-0">
                      <CardItem translateZ={38} className="relative w-full">
                        <div className="relative overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg-deep)]">
                          <Lens
                            zoomFactor={1.8}
                            lensSize={110}
                            isStatic={false}
                            ariaLabel={`Zoom preview of ${project.title}`}
                          >
                            <div className="h-40 w-full overflow-hidden bg-[var(--bg-deep)] sm:h-44">
                              <img
                                src={project.image}
                                alt={project.title}
                                className="h-full w-full object-cover object-top"
                                loading="lazy"
                              />
                            </div>
                          </Lens>

                          {/* Floating Top-Left Index Pill */}
                          <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface)]/92 px-2 py-0.5 font-mono-tabular text-[11px] font-medium text-[var(--accent)] backdrop-blur-md">
                            {plateNum}
                          </span>

                          {/* Floating Top-Right Demo Quick Trigger */}
                          {project.credentials && (
                            <button
                              type="button"
                              onClick={() => setExpandedProject(project)}
                              className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface)]/92 px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-[var(--ink)] backdrop-blur-md transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <KeyRound size={11} strokeWidth={1.5} />
                              <span>Demo</span>
                            </button>
                          )}
                        </div>
                      </CardItem>
                    </div>

                    {/* Tight Editorial Content Body */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <CardItem
                          translateZ={22}
                          className="font-mono-tabular text-[11px] text-[var(--ink-muted)]"
                        >
                          {project.category}
                        </CardItem>

                        <CardItem translateZ={28} className="mt-1">
                          <h3 className="font-display text-xl font-normal leading-snug tracking-[-0.01em] text-[var(--ink)]">
                            {project.title}
                          </h3>
                        </CardItem>

                        <CardItem translateZ={20} className="mt-1.5">
                          <p className="line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {project.description}
                          </p>
                        </CardItem>

                        {/* Compact Inline Stack Line */}
                        <CardItem
                          translateZ={18}
                          className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tabular text-[11px] text-[var(--ink-muted)]"
                        >
                          {project.stack.map((tech, idx) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-2"
                            >
                              <span>{tech}</span>
                              {idx < project.stack.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 rounded-full bg-[var(--hairline-strong)]"
                                />
                              )}
                            </span>
                          ))}
                        </CardItem>
                      </div>

                      {/* Sleek Compact Action Row */}
                      <CardItem
                        translateZ={34}
                        className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--hairline)] pt-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--ink)] px-3 text-xs font-medium text-[var(--surface)] transition-[background-color,transform] duration-150 hover:bg-[#2c2a27] active:scale-[0.98]"
                          >
                            <span>Live</span>
                            <ArrowUpRight size={13} strokeWidth={1.6} />
                          </a>

                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--surface-raised)]"
                          >
                            <Code2
                              size={13}
                              strokeWidth={1.5}
                              className="text-[var(--ink-secondary)]"
                            />
                            <span>Code</span>
                          </a>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedProject(project)}
                          className="font-mono-tabular text-[11px] text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--accent)]"
                        >
                          {project.credentials ? "Credentials" : "Details"}
                        </button>
                      </CardItem>
                    </div>
                  </CardSpotlight>
                </CardBody>
              </CardContainer>
            </motion.div>
          );
        })}
      </div>

      {/* Aceternity Expandable Card Detail Modal (Full Preview + Demo Credentials) */}
      <AnimatePresence>
        {expandedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setExpandedProject(null)}
              className="fixed inset-0 bg-[#181715]/45 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={expandedProject.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[0_24px_64px_rgba(24,23,21,0.18)]"
            >
              {/* Modal Image Preview */}
              <div className="relative bg-[var(--bg-deep)]">
                <img
                  src={expandedProject.image}
                  alt={expandedProject.title}
                  className="h-52 w-full object-cover object-top sm:h-64"
                />
                <button
                  type="button"
                  onClick={() => setExpandedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)]/92 text-[var(--ink)] backdrop-blur-md transition-colors duration-150 hover:bg-[var(--surface-raised)]"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-4 p-5 sm:p-6">
                <div>
                  <p className="font-mono-tabular text-xs text-[var(--accent)]">
                    {expandedProject.category} · {expandedProject.domain}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-normal text-[var(--ink)]">
                    {expandedProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {expandedProject.description}
                  </p>
                </div>

                {expandedProject.credentials && (
                  <div className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] p-4">
                    <div className="mb-2 flex items-center gap-1.5 font-mono-tabular text-xs text-[var(--accent)]">
                      <KeyRound size={13} strokeWidth={1.5} />
                      <span>Demo credentials</span>
                    </div>
                    <div className="divide-y divide-[var(--hairline)]">
                      {expandedProject.credentials.map((item) => (
                        <div
                          key={item.role}
                          className="flex flex-col gap-0.5 py-1.5 first:pt-0 last:pb-0 font-mono-tabular text-xs sm:flex-row sm:items-baseline sm:justify-between"
                        >
                          <span className="text-[var(--ink-secondary)]">
                            {item.role}
                          </span>
                          <span className="break-all text-[var(--ink)]">
                            {item.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {expandedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--hairline)] bg-[var(--surface-raised)] px-2.5 py-1 font-mono-tabular text-xs text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 border-t border-[var(--hairline)] pt-4">
                  <a
                    href={expandedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-[10px]"
                  >
                    <MovingBorderFrame
                      duration={3200}
                      containerClassName="w-full"
                      className="h-10 gap-2 border-0 bg-[var(--ink)] text-sm font-medium text-[var(--surface)] hover:bg-[#2c2a27]"
                    >
                      <span>Launch live site</span>
                      <ArrowUpRight size={15} strokeWidth={1.5} />
                    </MovingBorderFrame>
                  </a>

                  <a
                    href={expandedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-raised)] px-4 text-sm font-medium text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
                  >
                    <Code2 size={15} strokeWidth={1.5} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
