import { ProjectContainer } from "./ProjectContainer";
import { Spotlight } from "../ui/Spotlight";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-[var(--hairline)] bg-[var(--surface)] py-20 lg:py-28"
    >
      {/* Luminous Cobalt & Warm Coral Studio Spotlights */}
      <Spotlight
        className="-top-32 left-1/4 opacity-70"
        fill="#3B82F6"
      />
      <Spotlight
        className="-top-24 left-1/2 opacity-55"
        fill="#FB923C"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-10">
        <ProjectContainer />
      </div>
    </section>
  );
};

export default Projects;
