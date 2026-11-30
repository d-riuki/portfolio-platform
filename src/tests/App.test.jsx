import { test, expect } from '@jest/globals'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import ProjectDetails from '../pages/ProjectDetails'
import { useState } from 'react'

const projects = [
  {
    id: '1',
    title: 'Personal Portfolio Website',
    description: 'A personal portfolio website.',
    category: 'Web Development',
    url: 'https://d-riuki.github.io/portfolio-website/'
  },
  {
    id: '2',
    title: 'Horizon Nest Travels',
    description: 'A travel and tourism website.',
    category: 'Travel & Tourism'
  },
  {
    id: '3',
    title: 'Fourway Construction',
    description: 'A construction company website.',
    category: 'Corporate Website'
  }
]

const TestApp = () => {
  const [items, setItems] = useState(projects)

  return (
    <MemoryRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              projects={items}
              onAddProject={(project) =>
                setItems((previous) => [...previous, project])
              }
              loading={false}
              error={null}
            />
          }
        />

        <Route
          path="/projects/:id"
          element={
            <ProjectDetails
              projects={items}
              loading={false}
              error={null}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  )
}

test('displays initial projects', () => {
  render(<TestApp />)

  expect(screen.getByText('Personal Portfolio Website')).toBeInTheDocument()
  expect(screen.getByText('Horizon Nest Travels')).toBeInTheDocument()
  expect(screen.getByText('Fourway Construction')).toBeInTheDocument()
})

test('adds a new project', () => {
  render(<TestApp />)

  fireEvent.change(screen.getByLabelText('Title'), {
    target: { value: 'New Project' }
  })

  fireEvent.change(screen.getByLabelText('Description'), {
    target: { value: 'My new React application' }
  })

  fireEvent.click(screen.getByRole('button', {
    name: /add project/i
  }))

  expect(screen.getByText('New Project')).toBeInTheDocument()
})

test('filters projects by search term', () => {
  render(<TestApp />)

  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'Horizon' }
  })

  expect(screen.getByText('Horizon Nest Travels')).toBeInTheDocument()
  expect(screen.queryByText('Fourway Construction')).not.toBeInTheDocument()
})

test('displays empty search message', () => {
  render(<TestApp />)

  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'Unknown Project' }
  })

  expect(screen.getByText('No projects found')).toBeInTheDocument()
})

test('clears search results', () => {
  render(<TestApp />)

  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'Horizon' }
  })

  fireEvent.click(screen.getByRole('button', {
    name: 'Clear'
  }))

  expect(screen.getByText('Fourway Construction')).toBeInTheDocument()
})

test('clears form after submission', () => {
  render(<TestApp />)

  const title = screen.getByLabelText('Title')
  const description = screen.getByLabelText('Description')

  fireEvent.change(title, {
    target: { value: 'Test Project' }
  })

  fireEvent.change(description, {
    target: { value: 'Test description' }
  })

  fireEvent.click(screen.getByRole('button', {
    name: /add project/i
  }))

  expect(title).toHaveValue('')
  expect(description).toHaveValue('')
})

test('opens the correct project details', () => {
  render(<TestApp />)

  fireEvent.click(screen.getAllByRole('link', {
    name: /view details/i
  })[0])

  expect(screen.getByText('About this project')).toBeInTheDocument()
  expect(screen.getByText('Personal Portfolio Website')).toBeInTheDocument()
})

test('displays the correct live website link', () => {
  render(<TestApp />)

  expect(screen.getByRole('link', {
    name: /live website/i
  })).toHaveAttribute(
    'href',
    'https://d-riuki.github.io/portfolio-website/'
  )
})