import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ConfettiFireworks } from "../ui/ConfettiFireworks";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { CardSpotlight } from "../ui/CardSpotlight";
import { MovingBorderFrame } from "../ui/MovingBorder";

interface FormData {
  user_name: string;
  user_email: string;
  message: string;
}

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement | null>(null);

  const [formData, setFormData] = useState<FormData>({
    user_name: "",
    user_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const isFormValid =
    formData.user_name.trim() &&
    formData.user_email.trim() &&
    formData.message.trim();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    try {
      setLoading(true);

      // Replace this with EmailJS / backend integration
      await new Promise((res) => setTimeout(res, 1500));

      setSuccessMessage("Message sent successfully");
      setShowConfetti(true);

      setFormData({
        user_name: "",
        user_email: "",
        message: "",
      });

      setTimeout(() => {
        setShowConfetti(false);
        setSuccessMessage("");
      }, 4000);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      {/* Aceternity Background Beams */}
      <BackgroundBeams className="opacity-85" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end lg:mb-14">
          <div>
            <p className="font-mono-tabular text-xs text-[var(--accent)]">
              04 · Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-[var(--ink)] sm:text-4xl">
              Get in touch
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            If you have a frontend internship, project inquiry, or question,
            send a message below or reach out directly.
          </p>
        </div>

        {/* 12-Column Split */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Form wrapped in CardSpotlight */}
          <CardSpotlight className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 p-6 backdrop-blur-sm sm:p-8 lg:col-span-7">
            <form ref={formRef} onSubmit={submitHandler} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="user_name"
                    required
                    placeholder="Your name"
                    value={formData.user_name}
                    onChange={handleChange}
                    className="h-11 w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)]/90 px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-[border-color,background-color] duration-150 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="user_email"
                    required
                    placeholder="you@example.com"
                    value={formData.user_email}
                    onChange={handleChange}
                    className="h-11 w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)]/90 px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-[border-color,background-color] duration-150 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Share details about a role, project, or question"
                  value={formData.message}
                  onChange={handleChange}
                  className="h-40 w-full resize-none rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg)]/90 px-4 py-3 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-[border-color,background-color] duration-150 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                {!isFormValid || loading ? (
                  <button
                    type="submit"
                    disabled
                    className="inline-flex h-11 cursor-not-allowed items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-raised)] px-6 text-sm font-medium text-[var(--ink-muted)]"
                  >
                    {loading ? "Sending..." : "Send message"}
                  </button>
                ) : (
                  <MovingBorderFrame
                    duration={3200}
                    className="border-0 bg-transparent p-0"
                  >
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center rounded-[9px] bg-[var(--accent)] px-6 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                    >
                      Send message
                    </button>
                  </MovingBorderFrame>
                )}

                {successMessage && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-sm text-[var(--positive)]"
                  >
                    <Check size={16} strokeWidth={1.75} />
                    <span>{successMessage}</span>
                  </p>
                )}
              </div>
            </form>
          </CardSpotlight>

          {/* Right: Direct Contact Ledger */}
          <div className="space-y-4 lg:col-span-5">
            <CardSpotlight className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 backdrop-blur-sm">
              <div className="divide-y divide-[var(--hairline)]">
                <a
                  href="mailto:tonmoy.a009@gmail.com"
                  className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-150 hover:bg-[var(--surface-raised)]/80"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eff6ff] text-[#2563eb] dark:bg-[#1e3a8a]/40 dark:text-[#60a5fa]">
                      <Mail size={16} strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                        Email
                      </p>
                      <p className="mt-0.5 truncate text-sm text-[var(--ink)]">
                        tonmoy.a009@gmail.com
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                  />
                </a>

                <a
                  href="tel:+8801700962184"
                  className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-150 hover:bg-[var(--surface-raised)]/80"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ecfdf5] text-[#059669] dark:bg-[#064e3b]/45 dark:text-[#34d399]">
                      <Phone size={16} strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                        Phone
                      </p>
                      <p className="mt-0.5 font-mono-tabular text-sm text-[var(--ink)]">
                        +880 1700-962184
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                  />
                </a>

                <div className="flex items-center gap-3.5 px-6 py-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff7ed] text-[#ea580c] dark:bg-[#7c2d12]/35 dark:text-[#fb923c]">
                    <MapPin size={16} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--ink)]">
                      Rajshahi, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </CardSpotlight>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/tonmoystark"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 px-4 text-sm font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(24,23,21,0.04)] backdrop-blur-sm transition-colors duration-150 hover:border-[rgba(35,71,197,0.35)] hover:bg-[var(--surface-raised)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github
                    size={16}
                    strokeWidth={1.5}
                    className="text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                  />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/md-hafizur-rahman-69b723258/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 px-4 text-sm font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(24,23,21,0.04)] backdrop-blur-sm transition-colors duration-150 hover:border-[rgba(35,71,197,0.35)] hover:bg-[var(--surface-raised)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin
                    size={16}
                    strokeWidth={1.5}
                    className="text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                  />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="text-[var(--ink-muted)] transition-colors duration-150 group-hover:text-[var(--accent)]"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {showConfetti && <ConfettiFireworks />}
    </section>
  );
}
