# Personal Project Showcase

## About the Project

This is a personal project showcase that I developed using React for my Moringa School summative assessment.

Since I already work with websites, I decided to use some of my actual projects instead of creating fictional ones. The idea was to build a platform where I could showcase my work and easily add more projects as I continue developing my skills.

## Features

- Display existing projects with their titles, descriptions and images.
- Add new projects using a form.
- Search and filter projects without refreshing the page.
- View individual project details.
- Visit the live websites of existing projects.
- Save newly added projects using localStorage.
- Responsive layout for different screen sizes.
- Display appropriate messages when projects are loading, unavailable or not found.

## Technologies Used

- React
- JavaScript
- HTML and CSS
- Vite
- React Router
- Fetch API
- Jest and React Testing Library
- ESLint

## Getting Started

Clone the repository:

```bash
git clone https://github.com/d-riuki/portfolio-platform.git
```

Navigate to the project folder:

```bash
cd portfolio-platform
```

Install the required dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

Open the localhost link provided in the terminal to access the application.

## How to Use the Application

Once the application is running, you can:

1. Browse the existing projects.
2. Add a new project by entering its title and description.
3. Use the search bar to find a specific project.
4. Click View Details to open an individual project.
5. Visit the live website where a link is available.

Added projects remain available after refreshing the page because they are saved in the browser's localStorage.

## Project Structure

The application is divided into reusable components to make the code easier to manage.

- **components:** Contains the header, footer, project form, search bar, project list and project cards.
- **pages:** Contains the home page, project details page and the not-found page.
- **hooks:** Contains the custom hook used to fetch and manage project data.
- **styles:** Contains the application styling.
- **tests:** Contains the automated tests.
- **public:** Contains the initial project data and website images.

## React Concepts Applied

### Components and Props

The application uses functional components. Props are used to pass project data and callback functions between parent and child components.

### State Management

The useState hook is used to manage projects, form inputs and search functionality. Shared project state is managed through the useProjects custom hook.

### Event Handling

Event handlers are used to manage form submissions, input changes, search filtering and button interactions.

### Data Fetching

The initial project data is retrieved from the projects.json file using the Fetch API and useEffect. LocalStorage is used to retain project data after refreshing the application.

### Routing

React Router is used to navigate between the home page and individual project details without reloading the entire application.

### Styling

I went with a simple design. I wanted the focus to remain on the projects rather than having too many design elements. CSS media queries are used to make the layout responsive.

## Testing

The application was tested using Jest and React Testing Library.

The eight tests cover:

- Displaying existing projects.
- Adding a new project.
- Filtering projects.
- Displaying an empty search message.
- Clearing search results.
- Resetting the form after submission.
- Navigating to project details.
- Displaying the correct website link.

All eight tests passed during development.

To run the tests:


```bash
npm test
```


## Projects Featured

- Personal Portfolio Website
- Horizon Nest Travels
- Fourway Construction

## Application Preview

![Personal Project Showcase](public/images/showcase.png)

## Author

Diana Muriuki
