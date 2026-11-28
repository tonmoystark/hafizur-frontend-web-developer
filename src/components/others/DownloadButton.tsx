import { ArrowDownRight } from "lucide-react";

const DownloadButton = () => {
  return (
    <span className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(37,99,235,0.24)] transition-[background-color,transform,box-shadow] duration-150 hover:bg-[var(--accent-hover)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.32)] active:scale-[0.98]">
      <span>View projects</span>
      <ArrowDownRight size={16} strokeWidth={1.6} />
    </span>
  );
};

export default DownloadButton;
