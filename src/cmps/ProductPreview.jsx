import { Link } from 'react-router-dom'

export function ProductPreview({ product }) {

    const { _id, number, name, sku, type, marketingDate, description } = product

    return (
        <article className="product-preview">
            <h1 className="product-name">
                <Link to={`/products/${_id}`}>{name}</Link>
            </h1>
            <p><strong>#</strong> {number}</p>
            <p><strong>SKU:</strong> {sku}</p>
            <p><strong>Type:</strong> {type}</p>
            <p><strong>Marketing Date:</strong> {formatDate(marketingDate)}</p>
            {description && (
                <p><strong>Description:</strong> {description}</p>
            )}
        </article>
    )
}

function formatDate(isoDate) {
    if (!isoDate) return '-'
    return new Date(isoDate).toLocaleDateString('en-GB')
}