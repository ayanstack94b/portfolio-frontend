import ProjectList from "./ProjectList/ProjectList";
import ProjectGrid from "./ProjectGrid/ProjectGrid";

export default function ProjectCollection({ projects = [] }) {
  if (projects.length === 0) {
    return (
      <div className="work-empty-state">
        <p>No projects found in this category.</p>
      </div>
    );
  }

  const shouldUseGrid = projects.length >= 6;

  return (
    <section className="project-collection" aria-label="Projects">
      {shouldUseGrid ? (
        <ProjectGrid projects={projects} />
      ) : (
        <ProjectList projects={projects} />
      )}
    </section>
  );
}
