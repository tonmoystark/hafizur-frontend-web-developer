import myImage from "../../assets/myimage.webp";
import { ContactBtn } from "../others/ContactBtn";
import DownloadButton from "../others/DownloadButton";
import { Spotlight } from "../ui/Spotlight";
import { CardBody, CardContainer, CardItem } from "../ui/3dCard";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useEffect, useState } from "react";

const roles = [
  "Full-Stack Web Developer",
  "MERN Stack Developer",
  "Next.js & React Developer",
  "Backend Developer",
  "TypeScript Enthusiast",
  "UI Engineer",
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Home = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (index === roles.length) return;

    if (subIndex === roles[index].length + 1 && !deleting) {
      const pauseTimeout = setTimeout(() => setDeleting(true), 1200);
      return () => clearTimeout(pauseTimeout);
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (deleting ? -1 : 1));
      },
      deleting ? 40 : 80,
    );

    setText(roles[index].substring(0, subIndex));

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--hairline)] pt-16"
    >
      {/* Luminous Vivid Minimalist Spotlights */}
      <Spotlight
        className="-top-40 left-0 md:-top-24 md:left-32"
        fill="#3B82F6"
      />
      <Spotlight
        className="-top-28 left-24 md:left-96 opacity-80"
        fill="#FB923C"
      />

      {/* Minimal Radially-Masked Architectural Dot Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(var(--hero-dot) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 40%, black 20%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1200px] items-center px-6 py-16 md:px-10 lg:py-24">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-7"
          >
            {/* Availability Signature */}
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-3.5 py-1.5 text-xs font-medium text-[#047857] dark:border-[#065f46] dark:bg-[#064e3b]/40 dark:text-[#6ee7b7]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--positive)]"
              />
              <span>Junior Full-Stack Web Developer</span>
            </div>

            {/* Display Headline */}
            <h1 className="font-display text-[42px] font-normal leading-[1.04] tracking-[-0.025em] text-[var(--ink)] sm:text-[54px] lg:text-[66px]">
              Hafizur Rahman
              <span className="block text-[var(--accent)]">
                Full-Stack Web Developer
              </span>
            </h1>

            {/* Focus Ticker (preserves roles cycling state) */}
            <div className="mt-6 flex items-center gap-2 font-mono-tabular text-sm text-[var(--ink-muted)]">
              <span className="text-[var(--accent)]">Focus</span>
              <span aria-hidden="true">/</span>
              <span className="min-h-[20px] text-[var(--ink)]">
                {text}
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-[14px] w-[1.5px] translate-y-[2px] bg-[var(--accent)] animate-[blink-cursor_1.1s_step-end_infinite]"
                />
              </span>
            </div>

            {/* Lead Statement */}
            <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg sm:leading-[1.6]">
              Building modern, scalable web applications with Next.js,
              TypeScript, and Node.js, focusing on clean architecture and
              meaningful user experiences.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="rounded-lg">
                <DownloadButton />
              </a>
              <ContactBtn />
            </div>

            {/* Quiet Resume Link */}
            <div className="mt-6">
              <a
                href="./hafizur-frontend-resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-sm py-1 text-sm text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink)]"
              >
                <Download size={16} strokeWidth={1.5} />
                <span>Download resume (PDF)</span>
              </a>
            </div>

            {/* Structured Fact Ledger */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--hairline)] pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  Coursework · Udemy
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  MERN Web Development
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  Hitesh Choudhary
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  Coursework · Udemy
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  React & Next.js with AI
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  Hitesh Choudhary
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  Program · Hands-on
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  React, PHP & Laravel
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  CodeJogot
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive 3D Portrait Mat */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none"
          >
            <CardContainer containerClassName="w-full">
              <CardBody className="group/card relative w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] p-3 shadow-[0_12px_36px_rgba(15,23,42,0.08)] transition-colors duration-200 hover:border-[rgba(59,130,246,0.45)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                {/* Top Card Metadata */}
                <CardItem
                  translateZ={26}
                  className="mb-2.5 flex items-center justify-between px-1.5 font-mono-tabular text-[11px] text-[var(--ink-muted)]"
                >
                  <span>00 · Portrait</span>
                  <span className="text-[var(--accent)]">Rajshahi, BD</span>
                </CardItem>

                {/* Elevated Portrait Layer */}
                <CardItem translateZ={48} className="w-full">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg-deep)]">
                    <img
                      src="https://ik.imagekit.io/hafizur/portfolio/myimage.webp"
                      alt="Portrait of Hafizur Rahman"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />

                    {/* Minimal Floating Caption Bar */}
                    <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-lg border border-[var(--hairline)] bg-[var(--surface)]/92 px-3.5 py-2.5 backdrop-blur-md">
                      <div>
                        <p className="text-xs font-medium text-[var(--ink)]">
                          Hafizur Rahman
                        </p>
                        <p className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                          MERN · TypeScript · Next.js
                        </p>
                      </div>
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-warm)]" />
                    </div>
                  </div>
                </CardItem>

                {/* Bottom Coordinates */}
                <CardItem
                  translateZ={30}
                  className="mt-3 flex items-center justify-between px-1.5 pb-0.5 font-mono-tabular text-xs text-[var(--ink-muted)]"
                >
                  <span>Full-Stack Web Developer</span>
                  <span>24.37° N, 88.60° E</span>
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
