import ProjectGridCard from "./ProjectGridCard";

export default function ProjectGrid({ projects = [] }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectGridCard key={project.id} project={project} />
      ))}
    </div>
  );
}
