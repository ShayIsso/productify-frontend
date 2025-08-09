export function AppFooter() {
  return (
    <footer className="app-footer">
      <small>
        © {new Date().getFullYear()} Productify • CRUD demo
        {" · "}
        <a href="https://github.com/ShayIsso/productify-frontend" target="_blank" rel="noreferrer">Frontend</a>
        {" · "}
        <a href="https://github.com/ShayIsso/productify-backend" target="_blank" rel="noreferrer">Backend</a>
      </small>
    </footer>
  )
}
