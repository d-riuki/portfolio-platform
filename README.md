# Personal Project Showcase

## Description

A responsive Single Page Application (SPA) built with React to showcase personal and professional projects. Users can browse projects, search for specific projects, add new projects dynamically and navigate to individual project details.

This application was developed as part of the Moringa School Software Engineering summative assessment.

## Features

- Display a list of projects with images and descriptions.
- Dynamically add new projects through a controlled form.
- Search and filter projects in real time.
- View individual project details through client-side routing.
- Access live project websites.
- Fetch initial project data from a JSON file.
- Persist added projects using localStorage.
- Responsive design for desktop, tablet and mobile devices.
- Loading, error and empty search states.

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Fetch API
- Jest
- React Testing Library
- ESLint

## Installation and Setup

1. Clone the repository.
2. Open the project directory in your terminal.
3. Run `npm install` to install the dependencies.
4. Run `npm run dev` to start the development server.
5. Open the localhost URL displayed in the terminal.

## Usage

- Browse the available projects on the landing page.
- Enter a project title and description to add a new project.
- Use the search bar to filter projects.
- Click View Details to learn more about a project.
- Click Live Website to visit the original website.

## Component Hierarchy

- App
  - Header
  - Home
    - ProjectForm
    - SearchBar
    - ProjectList
      - ProjectCard
      - EmptyState
  - ProjectDetails
  - NotFound
  - Footer

Project state and data fetching are managed through the reusable useProjects custom hook.

## Testing

Run `npm test` to execute the Jest and React Testing Library tests.

The application includes eight passing tests covering project rendering, form submission, search filtering, empty search results, clearing searches, form resetting, project navigation and website links.

Run `npm run lint` to check code quality.

Run `npm run build` to generate the production build.

## Known Limitations

- Newly added projects are stored locally in the browser and are not synchronized across devices.
- Initial project data is fetched from a local JSON file rather than an external API.
- Newly added projects use placeholder thumbnails.
- The application does not currently include project editing or deletion.

## Featured Projects

- Personal Portfolio Website
- Horizon Nest Travels
- Fourway Construction

## Author

Diana Muriuki