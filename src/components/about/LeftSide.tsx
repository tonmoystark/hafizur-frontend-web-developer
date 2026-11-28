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
              Although I began my academic journey outside of computer science,
              I discovered a strong passion for web development that inspired me
              to transition into the tech field. Since then, I have dedicated
              myself to mastering frontend development and building responsive
              web applications.
            </p>
            <p>
              I completed professional training at CodeJogot, where I gained
              hands-on experience working with React, JavaScript, and Tailwind
              CSS to create real-world projects.
            </p>
            <p>
              I am now actively seeking a frontend internship opportunity where
              I can apply my skills, learn from experienced developers, and
              contribute to impactful products.
            </p>
          </div>
        </div>

        {/* Education & Training Ledger */}
        <div className="grid grid-cols-1 gap-4 border-t border-[var(--hairline)] pt-8 sm:grid-cols-2">
          <CardSpotlight className="rounded-xl border border-[#dbeafe] bg-[#f8fbff] p-6 dark:border-[#1e3a5f] dark:bg-[var(--bg)]">
            <span className="inline-block rounded-md bg-[#dbeafe] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[#1d4ed8] dark:bg-[#1e3a8a]/50 dark:text-[#93c5fd]">
              Education
            </span>
            <h4 className="mt-3 text-base font-medium text-[var(--ink)]">
              Bachelor of Arts (BA)
            </h4>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              Rajshahi College, Rajshahi
            </p>
            <p className="mt-4 border-t border-[#dbeafe] pt-3 font-mono-tabular text-xs text-[var(--ink-muted)] dark:border-[var(--hairline)]">
              4th year — running
            </p>
          </CardSpotlight>

          <CardSpotlight className="rounded-xl border border-[#d1fae5] bg-[#f5fdf9] p-6 dark:border-[#065f46]/70 dark:bg-[var(--bg)]">
            <span className="inline-block rounded-md bg-[#d1fae5] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[#047857] dark:bg-[#064e3b]/55 dark:text-[#6ee7b7]">
              Professional training
            </span>
            <h4 className="mt-3 text-base font-medium text-[var(--ink)]">
              Full Stack Web Development (PHP)
            </h4>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              CodeJogot — Running (8 months)
            </p>
            <p className="mt-4 border-t border-[#d1fae5] pt-3 font-mono-tabular text-xs font-medium text-[#047857] dark:border-[var(--hairline)] dark:text-[#34d399]">
              Frontend segment completed
            </p>
          </CardSpotlight>
        </div>
      </div>
    </TracingBeam>
  );
};

export default LeftSide;
