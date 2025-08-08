import { Navigate, BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppHeader } from './cmps/AppHeader'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'
import { ProductIndex } from './pages/ProductIndex'
import { ProductEdit } from './pages/ProductEdit'
import { AppFooter } from './cmps/AppFooter'
import { UserMsg } from './cmps/UserMsg'

export function App() {
  return (
    <Router>
      <div className="main-layout">
        <AppHeader />
        <UserMsg />

        <main className="flow">
          <Routes>
            <Route path="/" element={< HomePage />} />
            <Route path="/about" element={< AboutPage />} />

            <Route path="/product" element={<ProductIndex />} />
            <Route path="/product/edit/:productId" element={<ProductEdit />} />
            <Route path="/product/edit" element={<ProductEdit />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <AppFooter />
      </div>

    </Router>
  )
}
