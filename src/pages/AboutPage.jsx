export function AboutPage() {
    return (
        <section className="about-page">
            <h1>Product Management – Demo</h1>
            <p>
                A lightweight product admin built with React (Vite) and Node.js (Express) + MongoDB (Atlas).
                It showcases clean CRUD, search & filters, and a simple, responsive UI.
            </p>

            <div className="about-meta">
                <div>
                    <h3>Features</h3>
                    <ul>
                        <li>Create, Read, Update, Delete products</li>
                        <li>Search by name + filter by type/date</li>
                        <li>Cancel confirmation dialog</li>
                        <li>Responsive layout with a clean design</li>
                    </ul>
                </div>
                <div>
                    <h3>Tech Stack</h3>
                    <ul>
                        <li>Frontend: React + Vite, SCSS, MUI (icons/dialog)</li>
                        <li>Backend: Node.js, Express</li>
                        <li>Database: MongoDB Atlas</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}
