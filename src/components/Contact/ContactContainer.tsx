import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { CardSpotlight } from "../ui/CardSpotlight";
import { MovingBorderFrame } from "../ui/MovingBorder";

const directChannels = [
  {
    label: "Email",
    value: "tonmoy.a009@gmail.com",
    href: "mailto:tonmoy.a009@gmail.com",
    external: false,
    Icon: Mail,
    badgeClass:
      "bg-[#eff6ff] text-[#2563eb] dark:bg-[#1e3a8a]/40 dark:text-[#60a5fa]",
  },
  {
    label: "Phone",
    value: "+880 1700-962184",
    href: "tel:+8801700962184",
    external: false,
    Icon: Phone,
    badgeClass:
      "bg-[#ecfdf5] text-[#059669] dark:bg-[#064e3b]/45 dark:text-[#34d399]",
  },
  {
    label: "GitHub",
    value: "@tonmoystark",
    href: "https://github.com/tonmoystark",
    external: true,
    Icon: Github,
    badgeClass:
      "bg-[#f1f5f9] text-[#0f172a] dark:bg-[#1e293b] dark:text-[#dce3ee]",
  },
  {
    label: "LinkedIn",
    value: "Md Hafizur Rahman",
    href: "https://www.linkedin.com/in/md-hafizur-rahman-69b723258/",
    external: true,
    Icon: Linkedin,
    badgeClass:
      "bg-[#eff6ff] text-[#0a66c2] dark:bg-[#1e3a8a]/40 dark:text-[#60a5fa]",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      {/* Aceternity Background Beams */}
      <BackgroundBeams className="opacity-85" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end lg:mb-12">
          <div>
            <p className="font-mono-tabular text-xs text-[var(--accent)]">
              04 · Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-[var(--ink)] sm:text-4xl">
              Get in touch
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[var(--ink-muted)]">
            <MapPin
              size={14}
              strokeWidth={1.6}
              className="text-[var(--accent-warm)]"
            />
            <span>Rajshahi, Bangladesh</span>
          </div>
        </div>

        {/* Direct Editorial CTA Card */}
        <CardSpotlight
          radius={360}
          className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 p-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] backdrop-blur-sm dark:shadow-[0_20px_56px_rgba(0,0,0,0.45)] sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-3 py-1 text-xs font-medium text-[#047857] dark:border-[#065f46] dark:bg-[#064e3b]/40 dark:text-[#6ee7b7]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--positive)]" />
                <span>Open to junior full-stack roles</span>
              </div>

              <h3 className="font-display text-2xl font-normal leading-tight tracking-[-0.015em] text-[var(--ink)] sm:text-3xl lg:text-[38px]">
                Let&apos;s build something together
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Have a junior developer opportunity, collaboration, or
                interesting project in mind? I'd love to connect. Feel free to
                reach out via email, phone, or any of my profiles below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:tonmoy.a009@gmail.com"
                className="rounded-[10px] transition-transform duration-150 active:scale-[0.98]"
              >
                <MovingBorderFrame
                  duration={3200}
                  className="h-11 gap-2 border-0 bg-[var(--accent)] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                >
                  <Mail size={16} strokeWidth={1.6} />
                  <span>Email me directly</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </MovingBorderFrame>
              </a>

              <a
                href="tel:+8801700962184"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)] px-5 font-mono-tabular text-xs font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
              >
                <Phone
                  size={15}
                  strokeWidth={1.6}
                  className="text-[var(--positive)]"
                />
                <span>+880 1700-962184</span>
              </a>
            </div>
          </div>
        </CardSpotlight>

        {/* 4 Direct Channel Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {directChannels.map(
            ({ label, value, href, external, Icon, badgeClass }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group block rounded-2xl"
              >
                <CardSpotlight
                  radius={200}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 p-5 backdrop-blur-sm transition-colors duration-150 group-hover:border-[var(--accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-black/5 dark:border-white/5 ${badgeClass}`}
                    >
                      <Icon size={16} strokeWidth={1.6} />
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-[var(--ink-muted)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                    />
                  </div>

                  <div className="mt-5">
                    <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                      {label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-[var(--ink)]">
                      {value}
                    </p>
                  </div>
                </CardSpotlight>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
