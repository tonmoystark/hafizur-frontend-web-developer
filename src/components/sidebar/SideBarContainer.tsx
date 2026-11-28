import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import HeadName from "../others/HeadName";
import { ThemeToggle } from "../others/ThemeToggle";
import SnowfallBackground from "../skills/SnowfallBackground";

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

const IRIS_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const ITEM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Sidebar = ({ setOpen }: { setOpen: (v: boolean) => void }) => {
  // Lock background scroll and allow Escape key to close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setOpen]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      initial={{
        clipPath: "circle(0% at calc(100% - 42px) 32px)",
      }}
      animate={{
        clipPath: "circle(150% at calc(100% - 42px) 32px)",
      }}
      exit={{
        clipPath: "circle(0% at calc(100% - 42px) 32px)",
        transition: { duration: 0.48, delay: 0.08, ease: IRIS_EASE },
      }}
      transition={{ duration: 0.62, ease: IRIS_EASE }}
      className="fixed inset-0 z-[70] flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Background Activity: Falling Stack Icons (Light) / Snowballs (Dark) */}
      <SnowfallBackground />

      {/* Subtle Origin Ambient Glow near Top-Right Menu Trigger */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 z-0 h-72 w-72 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(249, 115, 22, 0.14) 52%, transparent 72%)",
        }}
      />

      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
        transition={{ duration: 0.32, delay: 0.14, ease: ITEM_EASE }}
        className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b border-[var(--hairline)] bg-[var(--bg)]/80 px-6 backdrop-blur-md"
      >
        <div onClick={() => setOpen(false)}>
          <HeadName />
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)] active:scale-95"
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>
      </motion.div>

      {/* Staggered Masked Editorial Menu Links */}
      <nav
        aria-label="Mobile navigation"
        className="relative z-10 flex-1 overflow-y-auto px-6 py-8"
      >
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] bg-[var(--bg)]/55 backdrop-blur-[2px]">
          {menuItems.map((item, idx) => (
            <div key={item.href} className="overflow-hidden">
              <motion.a
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{
                  y: "-40%",
                  opacity: 0,
                  transition: { duration: 0.16, delay: idx * 0.02 },
                }}
                transition={{
                  duration: 0.45,
                  delay: 0.18 + idx * 0.055,
                  ease: ITEM_EASE,
                }}
                className="group flex items-baseline justify-between px-2 py-5 transition-colors duration-150"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                    {item.index}
                  </span>
                  <span className="font-display text-3xl font-normal text-[var(--ink)] transition-[color,transform] duration-150 group-hover:translate-x-1.5 group-hover:text-[var(--accent)]">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.6}
                  className="text-[var(--ink-muted)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                />
              </motion.a>
            </div>
          ))}
        </div>
      </nav>

      {/* Bottom Social Directory */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -12, transition: { duration: 0.16 } }}
        transition={{ duration: 0.4, delay: 0.38, ease: ITEM_EASE }}
        className="relative z-10 shrink-0 border-t border-[var(--hairline)] bg-[var(--bg)]/82 px-6 py-6 backdrop-blur-md"
      >
        <p className="mb-3 font-mono-tabular text-xs text-[var(--accent)]">
          Profiles
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
          {drawerSocials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              <span>{social.label}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="text-[var(--ink-muted)]"
              />
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;
