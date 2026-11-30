import { useState } from 'react'

const ProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    // Prevent empty project submissions
    if (!title.trim() || !description.trim()) return

    const newProject = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      category: 'Personal Project',
    }

    onAddProject(newProject)

    // Reset form fields
    setTitle('')
    setDescription('')
  }

  return (
    <section className="form-section">
      <h2>Add Project</h2>
      <p className="section-description">
        Add your latest work to your portfolio.
      </p>

      <form onSubmit={handleSubmit} className="project-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Enter project title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            placeholder="Describe your project"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows="4"
            required
          />
        </div>

        <button type="submit" className="primary-button">
          + Add Project
        </button>
      </form>
    </section>
  )
}

export default ProjectForm