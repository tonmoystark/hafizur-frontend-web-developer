import { CardSpotlight } from "../ui/CardSpotlight";
import { skillsData } from "./skills";

interface SkillsProficiencyProps {
  activeIndex?: number;
}

const disciplineNotes: Record<string, string> = {
  Frontend: "Markup, styling systems, and component architecture",
  Animation: "Timeline choreography and interactive UI motion",
  Backend: "APIs, server logic, and payment integrations",
  Database: "ORMs, relational schemas, and document stores",
  Others: "Static typing and production cloud deployment",
};

export default function SkillsProficiency({
  activeIndex = 0,
}: SkillsProficiencyProps) {
  return (
    <div className="space-y-10 lg:space-y-14">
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
            <div className="flex flex-col justify-between gap-2 pt-5 pb-5 sm:flex-row sm:items-end">
              <div className="overflow-hidden">
                <div
                  data-chapter-heading
                  className="flex items-baseline gap-3.5"
                >
                  <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                    {chapterNum}
                  </span>
                  <h3 className="font-display text-2xl font-normal leading-[1.15] text-[var(--ink)] sm:text-[30px]">
                    {group.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[var(--ink-muted)] sm:text-right">
                {disciplineNotes[group.title] ??
                  `${group.skills.length} technologies`}
              </p>
            </div>

            {/* Interactive Tool Tile Matrix (zero arbitrary percentages) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {group.skills.map((skill) => (
                <div key={skill.name} data-skill-tile>
                  <CardSpotlight
                    radius={180}
                    className="group h-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)]/92 p-3.5 backdrop-blur-[2px] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)] text-lg shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-transform duration-150 group-hover:scale-105 ${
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

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[var(--ink)]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 truncate font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                          {skill.role}
                        </p>
                      </div>
                    </div>
                  </CardSpotlight>
                </div>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
