import Section from "../../../shared/ui/Section";

import { projects } from "../../../entities/project/model/projects";
import { productionProjects } from "../../../entities/project/model/productionProjects";
import ProjectCard from "../../../entities/project/ui/ProjectCard";

export default function Projects() {
  return (
    <Section id="projects">
      <div>
        <h2 className="mb-6 mt-14 text-3xl font-bold text-cyan-400 md:text-4xl">
          Projetos em produção
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {productionProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <h2 className="mb-10 mt-14 text-3xl font-bold text-cyan-400 md:text-4xl">
          Projetos acadêmicos
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.toReversed().map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
