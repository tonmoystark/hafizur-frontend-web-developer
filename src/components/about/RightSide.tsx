import { AnimatedSocial } from "../ui/AnimatedSocial";

const RightSide = () => {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-medium text-[var(--ink)]">
          Social links
        </h3>
        <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
          06 channels
        </span>
      </div>
      <AnimatedSocial />
    </div>
  );
};

export default RightSide;
