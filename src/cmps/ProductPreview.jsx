import { Link } from "react-router-dom"
import { DeleteIcon } from "../assets/icons/DeleteIcon"
import { EditIcon } from "../assets/icons/EditIcon"

export function ProductPreview({ product, onRemove }) {
    const { _id, number, name, sku, type, marketingDate, description } = product

    return (
        <article className="product-card">
            <div className="card-icons">
                <Link to={`/product/edit/${_id}`} className="icon-btn edit" title="Edit product">
                    <EditIcon />
                </Link>
                <button className="icon-btn delete" onClick={() => onRemove(_id)} title="Remove product">
                    <DeleteIcon size={14}/>
                </button>
            </div>

            <h3 className="name">{name}</h3>
            <span className={`type-badge ${type}`}>{type}</span>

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


