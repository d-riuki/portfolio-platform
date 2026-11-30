import ProjectCard from './ProjectCard'
import EmptyState from './EmptyState'

const ProjectList = ({ projects }) => {
  if (projects.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </div>
  )
}

export default ProjectList