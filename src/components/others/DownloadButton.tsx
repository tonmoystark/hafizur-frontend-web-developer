import { ArrowDownRight } from "lucide-react";

const DownloadButton = () => {
  return (
    <span className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--ink)] px-5 text-sm font-medium text-[var(--surface)] shadow-[0_1px_2px_rgba(24,23,21,0.08)] transition-[background-color,transform] duration-150 hover:bg-[#2c2a27] active:scale-[0.98]">
      <span>View projects</span>
      <ArrowDownRight size={16} strokeWidth={1.5} />
    </span>
  );
};

export default DownloadButton;
