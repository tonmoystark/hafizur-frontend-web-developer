const HeadName = () => {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 rounded-md text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)]"
    >
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--hairline-strong)] bg-[var(--surface)] font-mono-tabular text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(24,23,21,0.04)]"
      >
        HR
      </span>
      <span className="text-[15px] font-medium tracking-normal">
        Hafizur Rahman
      </span>
    </a>
  );
};

export default HeadName;
