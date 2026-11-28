import { X, ArrowUpRight } from "lucide-react";
import HeadName from "../others/HeadName";

const menuItems = [
  { index: "01", label: "Home", href: "#home" },
  { index: "02", label: "About", href: "#about" },
  { index: "03", label: "Skills", href: "#skills" },
  { index: "04", label: "Projects", href: "#projects" },
  { index: "05", label: "Contact", href: "#contact" },
];

const drawerSocials = [
  { label: "GitHub", href: "https://github.com/tonmoystark" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/md-hafizur-rahman-69b723258/",
  },
  { label: "WhatsApp", href: "https://wa.me/+8801700962184" },
  { label: "Facebook", href: "https://www.facebook.com/hafizur.s007" },
  { label: "Instagram", href: "https://www.instagram.com/hafizur.s007/" },
  {
    label: "Email",
    href: "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJZdBMpGLcwWcVCzZGZpPNmfbxSKrKfLfsNrpwcjGvVMsJBsprtjlnKMXSFpkpsQWfZgLMg",
  },
];

const Sidebar = ({ setOpen }: { setOpen: (v: boolean) => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen w-full flex-col justify-between bg-[var(--bg-deep)] text-[var(--ink)]">
      {/* Top Bar */}
      <div className="flex h-16 items-center justify-between border-b border-[var(--hairline)] px-6">
        <div onClick={() => setOpen(false)}>
          <HeadName />
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--surface-raised)]"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Menu Items */}
      <nav aria-label="Mobile navigation" className="flex-1 px-6 py-8">
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline justify-between py-5 transition-colors duration-150"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-tabular text-xs text-[var(--accent)]">
                  {item.index}
                </span>
                <span className="font-display text-3xl font-normal text-[var(--ink)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight
                size={18}
                strokeWidth={1.5}
                className="text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--ink)]"
              />
            </a>
          ))}
        </div>
      </nav>

      {/* Bottom Social Directory */}
      <div className="border-t border-[var(--hairline)] px-6 py-6">
        <p className="mb-3 font-mono-tabular text-xs text-[var(--ink-muted)]">
          Profiles
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {drawerSocials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
            >
              <span>{social.label}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} className="text-[var(--ink-muted)]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
