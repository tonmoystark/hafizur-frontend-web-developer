import { TracingBeam } from "../ui/TracingBeam";
import { CardSpotlight } from "../ui/CardSpotlight";

const LeftSide = () => {
  return (
    <TracingBeam>
      <div className="space-y-10">
        {/* Narrative */}
        <div className="space-y-4">
          <p className="font-mono-tabular text-xs text-[var(--accent)]">
            Story
          </p>
          <h3 className="font-display text-2xl font-normal text-[var(--ink)]">
            About me
          </h3>
          <div className="space-y-4 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
            <p>
              I have developed my web development skills through hands-on
              projects and courses by Hitesh Choudhary on Udemy, including
              Complete Web Development and React & Next.js. My current tech
              stack includes React, Next.js, JavaScript, TypeScript, Node.js,
              TailwindCSS, PostgreSQL, and Prisma. I also received foundational
              training at CodeJogot.
            </p>
            <p>
              As a junior web developer, I focus on writing clean, maintainable
              code, following good engineering practices, and solving real-world
              problems. I am looking forward to joining an engineering team
              where I can contribute my skills, learn from experienced
              developers, and grow through meaningful projects.
            </p>
          </div>
        </div>

        {/* Education & Training Ledger */}
        <div className="grid grid-cols-1 gap-4 border-t border-[var(--hairline)] pt-8 sm:grid-cols-2">
          <CardSpotlight className="rounded-xl border border-[#dbeafe] bg-[#f8fbff] p-6 dark:border-[#1e3a5f] dark:bg-[var(--bg)]">
            <span className="inline-block rounded-md bg-[#dbeafe] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[#1d4ed8] dark:bg-[#1e3a8a]/50 dark:text-[#93c5fd]">
              Professional training
            </span>
            <h4 className="mt-3 text-base font-medium text-[var(--ink)]">
              Complete Web Development
            </h4>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              Udemy · Hitesh Choudhary
            </p>
            <p className="mt-4 border-t border-[#dbeafe] pt-3 font-mono-tabular text-xs text-[var(--ink-muted)] dark:border-[var(--hairline)]">
              Full-stack fundamentals, MERN stack, and traditional web
              development
            </p>
          </CardSpotlight>

          <CardSpotlight className="rounded-xl border border-[#d1fae5] bg-[#f5fdf9] p-6 dark:border-[#065f46]/70 dark:bg-[var(--bg)]">
            <span className="inline-block rounded-md bg-[#d1fae5] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[#047857] dark:bg-[#064e3b]/55 dark:text-[#6ee7b7]">
              Professional training
            </span>
            <h4 className="mt-3 text-base font-medium text-[var(--ink)]">
              React & Next.js
            </h4>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              Udemy · Hitesh Choudhary 
            </p>
            <p className="mt-4 border-t border-[#d1fae5] pt-3 font-mono-tabular text-xs font-medium text-[#047857] dark:border-[var(--hairline)] dark:text-[#34d399]">
              Modern frontend development, React ecosystem, and Next.js
            </p>
          </CardSpotlight>
        </div>
      </div>
    </TracingBeam>
  );
};

export default LeftSide;
