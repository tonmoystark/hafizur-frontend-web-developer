import { ProjectContainer } from "./ProjectContainer";
import { Spotlight } from "../ui/Spotlight";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-[var(--hairline)] bg-[var(--surface)] py-20 lg:py-28"
    >
      {/* Subtle Studio Spotlight */}
      <Spotlight
        className="-top-32 left-1/4 opacity-50"
        fill="#2347C5"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-10">
        <ProjectContainer />
      </div>
    </section>
  );
};

export default Projects;
