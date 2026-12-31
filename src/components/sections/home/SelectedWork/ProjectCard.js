import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <article className="selected-work-card">
      <Link
        href={`/work/${project.slug}`}
        className="selected-work-card__image-link"
        aria-label={`View ${project.title} project`}
      >
        <div className="selected-work-card__image-wrapper">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="selected-work-card__image"
            />
          ) : (
            <div className="selected-work-card__image-placeholder">
              <span>{project.title}</span>
            </div>
          )}
        </div>
      </Link>

      <div className="selected-work-card__content">
        <h3 className="selected-work-card__title">{project.title}</h3>

        <ul
          className="selected-work-card__categories"
          aria-label="Project disciplines"
        >
          {project.categories.map((category, index) => (
            <li key={category}>
              {index > 0 && (
                <span
                  className="selected-work-card__separator"
                  aria-hidden="true"
                >
                  /
                </span>
              )}
              {category}
            </li>
          ))}
        </ul>

        <p className="selected-work-card__description">
          {project.shortDescription}
        </p>

        <Link
          href={`/work/${project.slug}`}
          className="selected-work-card__link"
        >
          Explore project
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
