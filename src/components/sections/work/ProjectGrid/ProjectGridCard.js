import Image from "next/image";
import Link from "next/link";

export default function ProjectGridCard({ project }) {
  return (
    <article className="project-grid-card">
      <Link
        href={`/work/${project.slug}`}
        className="project-grid-card__image-link"
        aria-label={`View ${project.title} case study`}
      >
        <div className="project-grid-card__image-wrapper">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="project-grid-card__image"
            />
          ) : (
            <div className="project-grid-card__image-placeholder">
              <span>{project.title}</span>
            </div>
          )}
        </div>
      </Link>

      <div className="project-grid-card__content">
        <span className="project-grid-card__type">{project.projectType}</span>

        <div className="project-grid-card__heading">
          <h2 className="project-grid-card__title">{project.title}</h2>

          <Link
            href={`/work/${project.slug}`}
            className="project-grid-card__cta"
            aria-label={`Explore ${project.title} case study`}
          >
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <p className="project-grid-card__description">
          {project.shortDescription}
        </p>

        <ul className="project-grid-card__categories">
          {project.categories?.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
