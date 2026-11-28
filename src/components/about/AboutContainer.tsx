import LeftSide from "./LeftSide";
import RightSide from "./RightSide";

const AboutContainer = () => {
  return (
    <section
      id="about"
      className="border-b border-[var(--hairline)] bg-[var(--surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end lg:mb-16">
          <div>
            <p className="font-mono-tabular text-xs text-[var(--accent)]">
              01 · Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-[var(--ink)] sm:text-4xl">
              My journey into tech
            </h2>
          </div>
          <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
            Humanities to frontend engineering
          </p>
        </div>

        {/* Asymmetric 12-Column Split */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <LeftSide />
          </div>
          <div className="lg:col-span-5">
            <RightSide />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContainer;
