import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SkillsProficiency from "./SkillsProficiency";
import SnowfallBackground from "./SnowfallBackground";
import { skillsData } from "./skills";

gsap.registerPlugin(ScrollTrigger);

const totalSkills = skillsData.reduce(
  (sum, group) => sum + group.skills.length,
  0
);

const allSkillNames = skillsData.flatMap((group) =>
  group.skills.map((skill) => skill.name)
);

const ribbonMid = Math.ceil(allSkillNames.length / 2);
const ribbonRowTop = allSkillNames.slice(0, ribbonMid);
const ribbonRowBottom = allSkillNames.slice(ribbonMid);

const SkillContainer = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const chaptersWrapRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const ribbonWrapRef = useRef<HTMLDivElement | null>(null);
  const ribbonTopRef = useRef<HTMLDivElement | null>(null);
  const ribbonBottomRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const chapterEls = gsap.utils.toArray<HTMLElement>(
        "[data-skill-chapter]",
        sectionEl
      );

      // Track active discipline chapter as user scrolls
      chapterEls.forEach((chapterEl, idx) => {
        ScrollTrigger.create({
          trigger: chapterEl,
          start: "top 52%",
          end: "bottom 52%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      // Scrubbed vertical progress rail on desktop
      if (progressBarRef.current && chaptersWrapRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: chaptersWrapRef.current,
              start: "top 65%",
              end: "bottom 65%",
              scrub: 0.35,
            },
          }
        );
      }

      if (prefersReducedMotion) return;

      // Editorial entrance for sticky intro
      gsap.from("[data-skills-intro]", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 82%",
          once: true,
        },
      });

      // Per-chapter GSAP scroll choreography
      chapterEls.forEach((chapterEl) => {
        const rule = chapterEl.querySelector<HTMLElement>("[data-chapter-rule]");
        const heading = chapterEl.querySelector<HTMLElement>(
          "[data-chapter-heading]"
        );
        const rows = chapterEl.querySelectorAll<HTMLElement>("[data-skill-row]");
        const counters =
          chapterEl.querySelectorAll<HTMLElement>("[data-skill-count]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: chapterEl,
            start: "top 84%",
            once: true,
          },
        });

        if (rule) {
          tl.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.7,
              ease: "power3.out",
              transformOrigin: "left center",
            },
            0
          );
        }

        if (heading) {
          tl.fromTo(
            heading,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
            },
            0.08
          );
        }

        if (rows.length > 0) {
          tl.fromTo(
            rows,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.055,
              ease: "power2.out",
            },
            0.16
          );
        }

        // Precision tick bars fill sequentially
        rows.forEach((row, rowIdx) => {
          const activeTicks = row.querySelectorAll<HTMLElement>(
            "[data-tick-active='true']"
          );
          if (activeTicks.length > 0) {
            tl.fromTo(
              activeTicks,
              { scaleY: 0.25, opacity: 0.25 },
              {
                scaleY: 1,
                opacity: 1,
                duration: 0.32,
                stagger: 0.025,
                ease: "power2.out",
                transformOrigin: "bottom center",
              },
              0.22 + rowIdx * 0.05
            );
          }
        });

        // Tabular percentage counters animate from 0 to target level
        counters.forEach((counterEl, cIdx) => {
          const target = Number(counterEl.dataset.target ?? 0);
          const proxy = { value: 0 };
          tl.to(
            proxy,
            {
              value: target,
              duration: 0.75,
              ease: "power2.out",
              onUpdate: () => {
                counterEl.textContent = `${Math.round(proxy.value)}%`;
              },
            },
            0.2 + cIdx * 0.05
          );
        });
      });

      // Scroll-scrubbed dual typographic index band (moves only when scrolling)
      if (ribbonWrapRef.current && ribbonTopRef.current && ribbonBottomRef.current) {
        gsap.fromTo(
          ribbonTopRef.current,
          { xPercent: 0 },
          {
            xPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: ribbonWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          ribbonBottomRef.current,
          { xPercent: -12 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ribbonWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToChapter = (index: number) => {
    const target = sectionRef.current?.querySelector<HTMLElement>(
      `[data-skill-chapter='${index}']`
    );
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-b border-[var(--hairline)] py-20 lg:py-28"
    >
      {/* Falling Snowballs Canvas Background */}
      <SnowfallBackground />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Index & Scrubbed Progress Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p
              data-skills-intro
              className="font-mono-tabular text-xs text-[var(--accent)]"
            >
              02 · Technical expertise
            </p>
            <h2
              data-skills-intro
              className="mt-3 font-display text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl lg:text-[44px]"
            >
              Tools of the craft
            </h2>
            <p
              data-skills-intro
              className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]"
            >
              Five disciplines covering interface engineering, scroll and UI
              motion, server foundations, and deployment.
            </p>

            {/* Mobile/Tablet Quick Discipline Strip */}
            <div
              data-skills-intro
              className="mt-6 flex flex-wrap gap-1.5 lg:hidden"
            >
              {skillsData.map((group, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={group.title}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 ${
                      isActive
                        ? "border-[var(--hairline-strong)] bg-[var(--surface-raised)] text-[var(--ink)]"
                        : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
                    }`}
                  >
                    <span className="font-mono-tabular text-[11px] text-[var(--accent)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{group.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Scrubbed Discipline Navigator */}
            <div data-skills-intro className="relative mt-10 hidden pl-5 lg:block">
              {/* Background Hairline Track */}
              <div
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-px bg-[var(--hairline-strong)]"
              />
              {/* GSAP-Scrubbed Active Progress Indicator */}
              <div
                ref={progressBarRef}
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-[1.5px] origin-top bg-[var(--accent)]"
              />

              <nav aria-label="Skill disciplines" className="space-y-1">
                {skillsData.map((group, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={group.title}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`group flex h-10 w-full items-center justify-between rounded-lg px-3 text-left transition-colors duration-150 ${
                        isActive
                          ? "bg-[var(--surface)] text-[var(--ink)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--ink-secondary)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono-tabular text-xs transition-colors duration-150 ${
                            isActive
                              ? "text-[var(--accent)]"
                              : "text-[var(--ink-muted)]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm font-medium">
                          {group.title}
                        </span>
                      </span>

                      <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                        {String(group.skills.length).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Aggregate Summary */}
            <div
              data-skills-intro
              className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-6 lg:mt-10"
            >
              <div>
                <p className="font-mono-tabular text-2xl font-medium text-[var(--ink)]">
                  {String(totalSkills).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Core technologies
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-medium text-[var(--ink)]">
                  05
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Disciplines
                </p>
              </div>
            </div>
          </div>

          {/* Right Scroll-Choreographed Discipline Chapters */}
          <div ref={chaptersWrapRef} className="lg:col-span-8">
            <SkillsProficiency activeIndex={activeIndex} />
          </div>
        </div>
      </div>

      {/* Scroll-Scrubbed Dual Typographic Band (moves strictly on scroll) */}
      <div
        ref={ribbonWrapRef}
        aria-hidden="true"
        className="relative z-10 mt-16 overflow-hidden border-y border-[var(--hairline)] bg-[var(--bg-deep)]/85 py-6 backdrop-blur-[2px] select-none lg:mt-24 lg:py-8"
      >
        <div
          ref={ribbonTopRef}
          className="flex w-max items-center gap-8 whitespace-nowrap pl-6"
        >
          {[...ribbonRowTop, ...ribbonRowTop, ...ribbonRowTop].map(
            (name, idx) => (
              <span
                key={`top-${name}-${idx}`}
                className="flex items-center gap-8 font-display text-2xl font-normal tracking-[-0.01em] text-[rgba(15,23,42,0.2)] dark:text-[rgba(220,227,238,0.22)] sm:text-3xl"
              >
                <span
                  className={
                    name === "React" ||
                    name === "Next.js" ||
                    name === "JavaScript"
                      ? "text-[var(--accent)]"
                      : undefined
                  }
                >
                  {name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)] opacity-75" />
              </span>
            )
          )}
        </div>

        <div
          ref={ribbonBottomRef}
          className="mt-3 flex w-max items-center gap-8 whitespace-nowrap pl-6"
        >
          {[...ribbonRowBottom, ...ribbonRowBottom, ...ribbonRowBottom].map(
            (name, idx) => (
              <span
                key={`bottom-${name}-${idx}`}
                className="flex items-center gap-8 font-mono-tabular text-sm text-[rgba(15,23,42,0.28)] dark:text-[rgba(220,227,238,0.3)] sm:text-base"
              >
                <span
                  className={
                    name === "TypeScript" ||
                    name === "Prisma" ||
                    name === "Node.js"
                      ? "text-[var(--accent-warm)]"
                      : undefined
                  }
                >
                  {name}
                </span>
                <span className="text-[var(--ink-muted)] opacity-40">/</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default SkillContainer;
