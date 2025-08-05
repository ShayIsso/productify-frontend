import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ProductIndex } from './pages/ProductIndex.jsx'

export function App() {
  return (
    <Router>
      <main className="app main-layout">
        <Routes>
          <Route path="/" element={<ProductIndex />} />
        </Routes>
      </main>
    </Router>
  )
}
