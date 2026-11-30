import { Link } from 'react-router-dom'

const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <div className="project-thumbnail">
        {project.image ? (
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={`${project.title} website preview`}
            loading="lazy"
          />
        ) : (
          project.title.charAt(0).toUpperCase()
        )}
      </div>

      <div className="project-content">
        <span className="category">{project.category}</span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-links">
          <Link
            to={`/projects/${project.id}`}
            className="details-link"
          >
            View Details →
          </Link>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="website-link"
            >
              Live Website ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard