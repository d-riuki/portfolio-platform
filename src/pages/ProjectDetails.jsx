import { useParams, Link } from 'react-router-dom'

const ProjectDetails = ({ projects, loading, error }) => {
  const { id } = useParams()

  const project = projects.find(
    (project) => project.id === id
  )

  if (loading) {
    return <p className="status">Loading project...</p>
  }

  if (error) {
    return <p className="status" role="alert">{error}</p>
  }

  if (!project) {
    return (
      <main className="main-container">
        <h2>Project not found</h2>
        <Link to="/">← Back to Projects</Link>
      </main>
    )
  }

  return (
    <main className="main-container">
      <Link to="/" className="back-link">
        ← Back to Projects
      </Link>

      <article className="project-details">
        <div className="detail-thumbnail">
          {project.image ? (
            <img
              src={`${import.meta.env.BASE_URL}${project.image}`}
              alt={`${project.title} website preview`}
            />
          ) : (
            project.title.charAt(0).toUpperCase()
          )}
        </div>

        <span className="category">{project.category}</span>

        <h2>{project.title}</h2>

        <h3>About this project</h3>
        <p>{project.description}</p>

        {project.url && (
          <div className="project-links">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              Visit Website ↗
            </a>
          </div>
        )}
      </article>
    </main>
  )
}

export default ProjectDetails