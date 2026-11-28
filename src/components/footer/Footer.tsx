import { ArrowUp } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--bg-deep)] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 text-xs text-[var(--ink-muted)] sm:flex-row md:px-10">
        <p className="font-mono-tabular">
          © {new Date().getFullYear()} Tonmoy. Built with React & TypeScript
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
        >
          <span>Back to top</span>
          <ArrowUp size={14} strokeWidth={1.5} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
