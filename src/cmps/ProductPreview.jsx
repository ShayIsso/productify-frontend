import { Link } from "react-router-dom"

export function ProductPreview({ product, onRemove }) {
    const { _id, number, name, sku, type, marketingDate, description } = product

    return (
        <article className="product-card">
            <div className="card-icons">
                <Link to={`/product/edit/${_id}`} className="icon-btn edit">✏️</Link>
                <button className="icon-btn delete" onClick={() => onRemove(_id)}>✕</button>
            </div>

            <h3 className="name">{name}</h3>

            <ul className="details">
                <li><strong>#</strong> {number}</li>
                <li><strong>SKU:</strong> {sku}</li>
                <li><strong>Type:</strong> {type}</li>
                <li><strong>Marketing:</strong> {formatDate(marketingDate)}</li>
                {description && <li><strong>Description:</strong> {description}</li>}
            </ul>
        </article>
    )
}



function formatDate(d) {
    return d ? new Date(d).toLocaleDateString('en-GB') : '-'
}


