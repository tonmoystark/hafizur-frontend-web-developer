import HeadName from "../others/HeadName";
import { MiddleNav } from "./MiddleNav";
import { ContactBtn } from "../others/ContactBtn";
import { ThemeToggle } from "../others/ThemeToggle";
import { Menu } from "lucide-react";

interface HeaderProps {
  setOpen: (value: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-[var(--hairline)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 md:px-10">
        <HeadName />
        <MiddleNav />
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden md:block">
            <ContactBtn size="sm" />
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--surface-raised)] md:hidden"
          >
            <Menu size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
