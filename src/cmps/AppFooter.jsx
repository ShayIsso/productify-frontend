export function AppFooter() {
  return (
    <footer className="app-footer">
      <small>
        © {new Date().getFullYear()} Productify • CRUD demo
        {" · "}
        <a href="https://github.com/<you>/<fe-repo>" target="_blank" rel="noreferrer">Frontend</a>
        {" · "}
        <a href="https://github.com/<you>/<be-repo>" target="_blank" rel="noreferrer">Backend</a>
      </small>
    </footer>
  )
}
