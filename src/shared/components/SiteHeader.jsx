import { Link } from 'react-router-dom'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span role="img" aria-label="leaf">🌿</span> Paradise Nursery
        </Link>
        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}
