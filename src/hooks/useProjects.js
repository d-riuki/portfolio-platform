import { useState, useEffect } from 'react'

const useProjects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const savedProjects = localStorage.getItem('projects')

        if (savedProjects) {
          setProjects(JSON.parse(savedProjects))
        } else {
          const response = await fetch(
            `${import.meta.env.BASE_URL}projects.json`
          )

          if (!response.ok) {
            throw new Error('Failed to fetch projects')
          }

          const data = await response.json()
          setProjects(data)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  // Save projects whenever the list changes
  useEffect(() => {
    if (!loading && !error) {
      localStorage.setItem('projects', JSON.stringify(projects))
    }
  }, [projects, loading, error])

  const addProject = (newProject) => {
    setProjects((previousProjects) => [
      ...previousProjects,
      newProject
    ])
  }

  return { projects, loading, error, addProject }
}

export default useProjects