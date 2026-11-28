import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { skillsData } from "./skills";

interface SkillBubblesProps {
  activeCategory?: string;
  highlightedSkill?: string | null;
  onHighlightSkill?: (skillName: string | null) => void;
}

interface PositionedNode {
  id: string;
  name: string;
  category: string;
  level: number;
  icon: React.ReactNode;
  baseX: number;
  baseY: number;
}

// Deterministic well-spaced constellation coordinates (percent-like offsets in px)
const RING_LAYOUT: Array<[number, number]> = [
  [0, -108],
  [88, -60],
  [98, 22],
  [52, 92],
  [-48, 96],
  [-100, 30],
  [-92, -54],
  [-42, -42],
  [38, -30],
  [42, 36],
  [-36, 40],
  [0, 0],
  [96, -104],
  [-96, 102],
];

export default function SkillBubbles({
  activeCategory = "All",
  highlightedSkill = null,
  onHighlightSkill,
}: SkillBubblesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<string | null>(null);

  const nodes = useMemo<PositionedNode[]>(() => {
    const flat = skillsData.flatMap((category) =>
      category.skills.map((skill) => ({
        ...skill,
        category: category.title,
      }))
    );

    return flat.map((skill, index) => {
      const [baseX, baseY] = RING_LAYOUT[index % RING_LAYOUT.length];
      return {
        id: `${skill.name}-${index}`,
        name: skill.name,
        category: skill.category,
        level: skill.level,
        icon: skill.icon,
        baseX,
        baseY,
      };
    });
  }, []);

  const activeNodeName = highlightedSkill ?? pinnedSkill;
  const inspectedNode =
    nodes.find((node) => node.name === activeNodeName) ?? null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({
      x: e.clientX - rect.left - rect.width / 2,
      y: e.clientY - rect.top - rect.height / 2,
    });
  };

  const handleMouseLeave = () => {
    setPointer(null);
    onHighlightSkill?.(null);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]">
      {/* Top Field Bar */}
      <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-3.5">
        <span className="font-mono-tabular text-xs text-[var(--ink-secondary)]">
          Interactive stack field
        </span>
        <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
          14 nodes
        </span>
      </div>

      {/* Calm Drafting Canvas */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="drafting-grid relative flex h-[340px] w-full items-center justify-center overflow-hidden sm:h-[380px]"
      >
        {/* Subtle Center Crosshair */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-px w-full bg-[var(--hairline)] opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-full w-px bg-[var(--hairline)] opacity-60"
        />

        {nodes.map((node) => {
          const matchesCategory =
            activeCategory === "All" || node.category === activeCategory;
          const isFocused = activeNodeName === node.name;

          let x = node.baseX;
          let y = node.baseY;

          if (pointer) {
            const dx = node.baseX - pointer.x;
            const dy = node.baseY - pointer.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance > 0 && distance < 105) {
              const force = ((105 - distance) / 105) * 26;
              x += (dx / distance) * force;
              y += (dy / distance) * force;
            }
          }

          return (
            <motion.button
              key={node.id}
              type="button"
              aria-label={`${node.name}, ${node.category}, ${node.level}%`}
              animate={{
                x,
                y,
                opacity: matchesCategory ? 1 : 0.24,
              }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 24,
                mass: 0.8,
              }}
              onMouseEnter={() => onHighlightSkill?.(node.name)}
              onFocus={() => onHighlightSkill?.(node.name)}
              onClick={() =>
                setPinnedSkill((prev) =>
                  prev === node.name ? null : node.name
                )
              }
              className={`absolute flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-150 ${
                isFocused
                  ? "z-20 border-[var(--accent)] bg-[var(--surface-hover)] text-[var(--accent)]"
                  : "z-10 border-[var(--hairline-strong)] bg-[var(--surface-raised)] text-[var(--ink-secondary)] hover:border-[rgba(239,234,226,0.28)] hover:text-[var(--ink)]"
              }`}
            >
              <span className="text-lg">{node.icon}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Inspector Readout */}
      <div className="flex min-h-[48px] items-center justify-between border-t border-[var(--hairline)] bg-[var(--bg-deep)] px-5 py-3 font-mono-tabular text-xs">
        {inspectedNode ? (
          <>
            <div className="flex items-center gap-2 text-[var(--ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{inspectedNode.name}</span>
              <span className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--ink-secondary)]">
                {inspectedNode.category}
              </span>
            </div>
            <span className="text-[var(--accent)]">{inspectedNode.level}%</span>
          </>
        ) : (
          <span className="text-[var(--ink-muted)]">
            Hover or click any node to inspect proficiency
          </span>
        )}
      </div>
    </div>
  );
}
