// ProductPreview.jsx
import { Link } from 'react-router-dom'
import IconButton from '@mui/material/IconButton'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

export function ProductPreview({ product, onRemove }) {
    const { _id, number, name, sku, type, marketingDate, description } = product

    return (
        <article className="product-card">
            <div className="card-icons">
                <Link to={`/product/edit/${_id}`} title="Edit product">
                    <IconButton size="small" color="primary">
                        <EditIcon fontSize="small" />
                    </IconButton>
                </Link>

                <IconButton
                    size="small"
                    color="error"
                    title="Remove product"
                    onClick={() => onRemove(_id)}
                >
                    <DeleteIcon fontSize="small" />
                </IconButton>
            </div>

            <h3 className="name">{name}</h3>

            <span className={`type-badge ${type}`}>
                {type}{' '}
                {type === 'fruit' ? '🍑' : type === 'vegetable' ? '🥕' : '🌾'}
            </span>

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
