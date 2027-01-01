import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectListItem({ project, index = 0 }) {
  const projectNumber = String(index + 1).padStart(2, "0");

  const slideDirection = index % 2 === 0 ? -70 : 70;

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: slideDirection,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.article
      className="project-list-item"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >
      <div className="project-list-item__number">{projectNumber}</div>

      <Link
        href={`/work/${project.slug}`}
        className="project-list-item__image-link"
        aria-label={`View ${project.title} case study`}
      >
        <div className="project-list-item__image-wrapper">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 640px) 100vw, 40vw"
              className="project-list-item__image"
            />
          ) : (
            <div className="project-list-item__image-placeholder">
              <span>{project.title}</span>
            </div>
          )}
        </div>
      </Link>

      <div className="project-list-item__content">
        <div className="project-list-item__meta">
          <span>{project.projectType}</span>
        </div>

        <h2 className="project-list-item__title">{project.title}</h2>

        <p className="project-list-item__description">
          {project.shortDescription}
        </p>

        <ul className="project-list-item__categories">
          {project.categories?.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>
      </div>

      <Link
        href={`/work/${project.slug}`}
        className="project-list-item__cta"
        aria-label={`Read ${project.title} case study`}
      >
        <span>Read case study</span>
        <span aria-hidden="true">↗</span>
      </Link>
    </motion.article>
  );
}
