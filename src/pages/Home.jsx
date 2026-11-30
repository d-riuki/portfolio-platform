import { useState } from 'react'
import ProjectForm from '../components/ProjectForm'
import SearchBar from '../components/SearchBar'
import ProjectList from '../components/ProjectList'

const Home = ({ projects, onAddProject, loading, error }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProjects = projects.filter((project) =>
    `${project.title} ${project.description} ${project.category}`
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
  )

  const handleAddProject = (newProject) => {
    onAddProject(newProject)
    setSearchTerm('')
  }

  if (loading) return <p className="status">Loading projects...</p>
  if (error) return <p className="status" role="alert">{error}</p>

  return (
    <main className="main-container">
      <ProjectForm onAddProject={handleAddProject} />

      <section className="projects-section">
        <div className="section-heading">
          <h2>My Projects</h2>
          <span>{filteredProjects.length} projects</span>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <ProjectList projects={filteredProjects} />
      </section>
    </main>
  )
}

export default Home