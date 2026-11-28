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
    badgeClass:
      "bg-[#f1f5f9] text-[#0f172a] dark:bg-[#1e293b] dark:text-[#dce3ee]",
  },
  {
    name: "LinkedIn",
    handle: "Md Hafizur Rahman",
    href: "https://www.linkedin.com/in/md-hafizur-rahman-69b723258/",
    Icon: Linkedin,
    badgeClass:
      "bg-[#eff6ff] text-[#0a66c2] dark:bg-[#1e3a8a]/40 dark:text-[#60a5fa]",
  },
  {
    name: "Email",
    handle: "tonmoy.a009@gmail.com",
    href: "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJZdBMpGLcwWcVCzZGZpPNmfbxSKrKfLfsNrpwcjGvVMsJBsprtjlnKMXSFpkpsQWfZgLMg",
    Icon: Mail,
    badgeClass:
      "bg-[#fff7ed] text-[#ea580c] dark:bg-[#7c2d12]/35 dark:text-[#fb923c]",
  },
  {
    name: "WhatsApp",
    handle: "+880 1700-962184",
    href: "https://wa.me/+8801700962184",
    Icon: MessageCircle,
    badgeClass:
      "bg-[#f0fdf4] text-[#16a34a] dark:bg-[#064e3b]/40 dark:text-[#34d399]",
  },
  {
    name: "Facebook",
    handle: "hafizur.s007",
    href: "https://www.facebook.com/hafizur.s007",
    Icon: Facebook,
    badgeClass:
      "bg-[#eff6ff] text-[#1877f2] dark:bg-[#1e3a8a]/40 dark:text-[#60a5fa]",
  },
  {
    name: "Instagram",
    handle: "@hafizur.s007",
    href: "https://www.instagram.com/hafizur.s007/",
    Icon: Instagram,
    badgeClass:
      "bg-[#fdf2f8] text-[#e1306c] dark:bg-[#831843]/35 dark:text-[#f472b6]",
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
        {socialChannels.map(({ name, handle, href, Icon, badgeClass }, idx) => (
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
                  className="pointer-events-none absolute inset-0 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:shadow-none"
                />
              )}
            </AnimatePresence>

            <div className="relative z-10 flex min-w-0 items-center gap-3.5">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/5 transition-transform duration-150 group-hover:scale-105 dark:border-white/5 ${badgeClass}`}
              >
                <Icon size={15} strokeWidth={1.7} />
              </span>
              <span className="text-sm font-medium text-[var(--ink)]">
                {name}
              </span>
            </div>

            <div className="relative z-10 flex min-w-0 items-center gap-2.5">
              <span className="truncate font-mono-tabular text-xs text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--ink)]">
                {handle}
              </span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.6}
                className="shrink-0 text-[var(--ink-muted)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
