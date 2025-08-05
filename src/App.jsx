import { Navigate, BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ProductIndex } from './pages/ProductIndex'
import { ProductEdit } from './pages/ProductEdit'

export function App() {
  return (
    <Router>
      <main className="app main-layout">
        <Routes>
          <Route path="/" element={< HomePage />} />

          <Route path="/product" element={<ProductIndex />} />
          <Route path="/product/edit/:productId" element={<ProductEdit />} />
          <Route path="/product/edit" element={<ProductEdit />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  )
}
