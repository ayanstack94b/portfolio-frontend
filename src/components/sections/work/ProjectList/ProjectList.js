import ProjectListItem from "./ProjectListItem";
import "./ProjectList.css";

export default function ProjectList({ projects = [] }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <ProjectListItem key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
