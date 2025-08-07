import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <section className="home-page container flow">
      <h1>Welcome to the Product Management App</h1>
      <Link to="/product" className="btn go-products">Go to Products</Link>
    </section>
  )
}
