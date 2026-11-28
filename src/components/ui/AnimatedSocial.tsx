import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";

const socialChannels = [
  {
    name: "GitHub",
    handle: "@tonmoystark",
    href: "https://github.com/tonmoystark",
    Icon: Github,
  },
  {
    name: "LinkedIn",
    handle: "Md Hafizur Rahman",
    href: "https://www.linkedin.com/in/md-hafizur-rahman-69b723258/",
    Icon: Linkedin,
  },
  {
    name: "Email",
    handle: "tonmoy.a009@gmail.com",
    href: "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJZdBMpGLcwWcVCzZGZpPNmfbxSKrKfLfsNrpwcjGvVMsJBsprtjlnKMXSFpkpsQWfZgLMg",
    Icon: Mail,
  },
  {
    name: "WhatsApp",
    handle: "+880 1700-962184",
    href: "https://wa.me/+8801700962184",
    Icon: MessageCircle,
  },
  {
    name: "Facebook",
    handle: "hafizur.s007",
    href: "https://www.facebook.com/hafizur.s007",
    Icon: Facebook,
  },
  {
    name: "Instagram",
    handle: "@hafizur.s007",
    href: "https://www.instagram.com/hafizur.s007/",
    Icon: Instagram,
  },
];

export function AnimatedSocial() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div
      onMouseLeave={() => setHoveredIdx(null)}
      className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg)] p-2"
    >
      <div className="space-y-1">
        {socialChannels.map(({ name, handle, href, Icon }, idx) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredIdx(idx)}
            onFocus={() => setHoveredIdx(idx)}
            className="group relative flex h-14 items-center justify-between rounded-xl px-4"
          >
            {/* Aceternity HoverEffect Sliding Backdrop */}
            <AnimatePresence>
              {hoveredIdx === idx && (
                <motion.span
                  layoutId="social-hover-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="pointer-events-none absolute inset-0 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[0_1px_3px_rgba(24,23,21,0.05)]"
                />
              )}
            </AnimatePresence>

            <div className="relative z-10 flex min-w-0 items-center gap-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-colors duration-150 group-hover:border-[rgba(35,71,197,0.3)] group-hover:text-[var(--accent)]">
                <Icon size={15} strokeWidth={1.5} />
              </span>
              <span className="text-sm font-medium text-[var(--ink)]">
                {name}
              </span>
            </div>

            <div className="relative z-10 flex min-w-0 items-center gap-2.5">
              <span className="truncate font-mono-tabular text-xs text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--ink-secondary)]">
                {handle}
              </span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="shrink-0 text-[var(--ink-muted)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
