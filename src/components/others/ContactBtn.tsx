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
        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-sm font-medium text-white shadow-[0_2px_10px_rgba(37,99,235,0.22)] transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
      >
        <span>Contact</span>
        <ArrowUpRight size={15} strokeWidth={1.6} />
      </a>
    );
  }

  return (
    <a
      href="#contact"
      className="inline-flex rounded-[10px] transition-transform duration-150 active:scale-[0.98]"
    >
      <MovingBorderFrame
        duration={3400}
        className="h-11 gap-2 px-5 text-sm font-medium transition-colors duration-150 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
      >
        <span>Contact</span>
        <ArrowUpRight
          size={16}
          strokeWidth={1.6}
          className="text-[var(--accent-warm)]"
        />
      </MovingBorderFrame>
    </a>
  );
}
