import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="brand">
          Portfolio.
        </Link>

        <nav>
          <Link to="/">Projects</Link>
        </nav>
      </div>

      <div className="hero">
        <span className="eyebrow">PERSONAL PORTFOLIO</span>
        <h1>Personal Project Showcase</h1>
        <p>
          A collection of creative ideas, designs and development projects.
        </p>
      </div>
    </header>
  )
}

export default Header