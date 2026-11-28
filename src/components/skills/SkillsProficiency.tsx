import { skillsData } from "./skills";

interface SkillsProficiencyProps {
  activeIndex?: number;
}

const disciplineNotes: Record<string, string> = {
  Frontend: "Markup, styling systems, and component architecture",
  Animation: "Timeline choreography and interactive UI motion",
  Backend: "Server-side scripting and MVC application logic",
  Database: "Relational schema design and SQL querying",
  Others: "Static typing and production web deployment",
};

const TICK_COUNT = 10;

export default function SkillsProficiency({
  activeIndex = 0,
}: SkillsProficiencyProps) {
  return (
    <div className="space-y-12 lg:space-y-16">
      {skillsData.map((group, groupIdx) => {
        const isCurrent = activeIndex === groupIdx;
        const chapterNum = String(groupIdx + 1).padStart(2, "0");

        return (
          <article
            key={group.title}
            data-skill-chapter={groupIdx}
            className="scroll-mt-28"
          >
            {/* Animated Top Architectural Rule */}
            <div
              data-chapter-rule
              className={`h-px w-full transition-colors duration-300 ${
                isCurrent
                  ? "bg-[var(--accent)]"
                  : "bg-[var(--hairline-strong)]"
              }`}
            />

            {/* Chapter Heading Row */}
            <div className="flex flex-col justify-between gap-2 pt-6 pb-6 sm:flex-row sm:items-end">
              <div className="overflow-hidden">
                <div
                  data-chapter-heading
                  className="flex items-baseline gap-3.5"
                >
                  <span className="font-mono-tabular text-xs text-[var(--accent)]">
                    {chapterNum}
                  </span>
                  <h3 className="font-display text-2xl font-normal leading-[1.15] text-[var(--ink)] sm:text-[32px]">
                    {group.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[var(--ink-muted)] sm:text-right">
                {disciplineNotes[group.title] ??
                  `${group.skills.length} technologies`}
              </p>
            </div>

            {/* Precision Instrument Skill Ledger */}
            <div className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
              {group.skills.map((skill) => {
                const filledTicks = Math.round(
                  (skill.level / 100) * TICK_COUNT
                );
                const isLeadSkill = skill.level >= 85;

                return (
                  <div
                    key={skill.name}
                    data-skill-row
                    className="group grid grid-cols-[1fr_auto_48px] items-center gap-4 px-3 py-4 -mx-3 rounded-lg transition-colors duration-150 hover:bg-[var(--surface)] sm:grid-cols-[minmax(180px,1fr)_auto_56px] sm:gap-6"
                  >
                    {/* Icon + Name Column (authentic brand mark color on crisp tile) */}
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-base shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-transform duration-150 group-hover:scale-105 ${
                          skill.color === "#000000" ? "text-[var(--ink)]" : ""
                        }`}
                        style={
                          skill.color === "#000000"
                            ? undefined
                            : {
                                color:
                                  skill.color === "#F7DF1E"
                                    ? "#CA8A04"
                                    : skill.color,
                              }
                        }
                      >
                        {skill.icon}
                      </span>
                      <span className="truncate text-[15px] font-medium text-[var(--ink)]">
                        {skill.name}
                      </span>
                    </div>

                    {/* 10-Tick Architectural Precision Gauge */}
                    <div
                      aria-label={`${skill.name} proficiency ${skill.level} percent`}
                      className="flex items-end gap-[5px]"
                    >
                      {Array.from({ length: TICK_COUNT }, (_, tickIdx) => {
                        const isFilled = tickIdx < filledTicks;
                        return (
                          <span
                            key={tickIdx}
                            data-tick-active={isFilled ? "true" : "false"}
                            className={`inline-block w-[3px] rounded-[1px] transition-colors duration-150 ${
                              isFilled
                                ? isLeadSkill
                                  ? "h-4 bg-[var(--accent)]"
                                  : "h-4 bg-[#60a5fa] group-hover:bg-[var(--accent-warm)]"
                                : "h-2.5 bg-[rgba(15,23,42,0.12)] dark:bg-[rgba(220,227,238,0.14)]"
                            }`}
                          />
                        );
                      })}
                    </div>

                    {/* GSAP-Animated Tabular Counter */}
                    <span
                      data-skill-count
                      data-target={skill.level}
                      className="text-right font-mono-tabular text-sm text-[var(--ink-secondary)] transition-colors duration-150 group-hover:text-[var(--ink)]"
                    >
                      {skill.level}%
                    </span>
                  </div>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
