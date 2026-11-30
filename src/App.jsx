import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import NotFound from './pages/NotFound'
import useProjects from './hooks/useProjects'
import './styles/App.css'

const App = () => {
  const { projects, loading, error, addProject } = useProjects()

  return (
    <div className="app">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              projects={projects}
              onAddProject={addProject}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/projects/:id"
          element={
            <ProjectDetails
              projects={projects}
              loading={loading}
              error={error}
            />
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
