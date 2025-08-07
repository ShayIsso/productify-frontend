import { NavLink } from 'react-router-dom'

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="container header-inner">
        <h1 className="logo">📦 Productify</h1>

        <nav className="main-nav">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/product" className="nav-link">Products</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
        </nav>
      </div>
    </header>
  )
}
