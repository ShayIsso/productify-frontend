import { Link } from 'react-router-dom'

export function ProductPreview({ product }) {

    const { _id, name, sku, type, marketingDate, description } = product

    return (
        <Link to={`product/${_id}`}>
            <article className="product-preview">
                <h1 className="product-name">{name}</h1>
                <p><strong>SKU:</strong> {sku}</p>
                <p><strong>Type:</strong> {type}</p>
                <p><strong>Marketing Date:</strong> {formatDate(marketingDate)}</p>
                {description && (
                    <p><strong>Description:</strong> {description}</p>
                )}
            </article>
        </Link>
    )
}

function formatDate(isoDate) {
    if (!isoDate) return '-'
    return new Date(isoDate).toLocaleDateString('en-GB')
}