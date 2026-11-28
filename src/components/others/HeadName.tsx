const HeadName = () => {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 rounded-md text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)]"
    >
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[var(--accent)] font-mono-tabular text-xs font-medium text-white shadow-[0_2px_8px_rgba(37,99,235,0.28)]"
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
