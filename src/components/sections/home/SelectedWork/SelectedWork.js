import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { featuredProjects } from "@/src/data/projects";
import "./SelectedWork.css";



export default function SelectedWork() {
  const projectCount = String(featuredProjects.length).padStart(2, "0");

  return (
    <section className="selected-work section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="selected-work__header">
          <div className="selected-work__heading-group">
            <h2 className="selected-work__heading">Selected Work</h2>

            <span className="selected-work__count">({projectCount})</span>
          </div>

          <div className="selected-work__divider" />
        </div>

        {/* Project Grid */}
        <div className="selected-work__grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Section CTA */}
        <div className="selected-work__footer">
          <Link href="/work" className="main-cta">
            Visit Works
            <span className="cta-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
