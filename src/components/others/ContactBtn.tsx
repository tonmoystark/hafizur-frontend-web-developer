import { ArrowUpRight } from "lucide-react";
import { MovingBorderFrame } from "../ui/MovingBorder";

interface ContactBtnProps {
  size?: "sm" | "md";
}

export function ContactBtn({ size = "md" }: ContactBtnProps) {
  if (size === "sm") {
    return (
      <a
        href="#contact"
        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(24,23,21,0.04)] transition-[background-color,border-color,color,transform] duration-150 hover:border-[rgba(24,23,21,0.28)] hover:bg-[var(--surface-raised)] active:scale-[0.98]"
      >
        <span>Contact</span>
        <ArrowUpRight
          size={15}
          strokeWidth={1.5}
          className="text-[var(--ink-secondary)]"
        />
      </a>
    );
  }

  return (
    <a
      href="#contact"
      className="inline-flex rounded-[10px] transition-transform duration-150 active:scale-[0.98]"
    >
      <MovingBorderFrame
        duration={3600}
        className="h-11 gap-2 px-5 text-sm font-medium transition-colors duration-150 hover:bg-[var(--surface-raised)]"
      >
        <span>Contact</span>
        <ArrowUpRight
          size={16}
          strokeWidth={1.5}
          className="text-[var(--accent)]"
        />
      </MovingBorderFrame>
    </a>
  );
}
