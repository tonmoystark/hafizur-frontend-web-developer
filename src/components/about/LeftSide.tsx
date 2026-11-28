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
          <CardSpotlight className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] p-6">
            <p className="font-mono-tabular text-xs text-[var(--accent)]">
              Education
            </p>
            <h4 className="mt-3 text-base font-medium text-[var(--ink)]">
              Bachelor of Arts (BA)
            </h4>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              Rajshahi College, Rajshahi
            </p>
            <p className="mt-4 border-t border-[var(--hairline)] pt-3 font-mono-tabular text-xs text-[var(--ink-muted)]">
              4th year — running
            </p>
          </CardSpotlight>

          <CardSpotlight className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] p-6">
            <p className="font-mono-tabular text-xs text-[var(--accent)]">
              Professional training
            </p>
            <h4 className="mt-3 text-base font-medium text-[var(--ink)]">
              Full Stack Web Development (PHP)
            </h4>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              CodeJogot — Running (8 months)
            </p>
            <p className="mt-4 border-t border-[var(--hairline)] pt-3 font-mono-tabular text-xs font-medium text-[var(--positive)]">
              Frontend segment completed
            </p>
          </CardSpotlight>
        </div>
      </div>
    </TracingBeam>
  );
};

export default LeftSide;
