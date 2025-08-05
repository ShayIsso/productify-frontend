import { ProductPreview } from "./ProductPreview"
import { Link } from "react-router-dom"

export function ProductList({ products, onRemoveProduct }) {
    return (
        <section className="product-list">
            <ul>
                {products.map(product => (
                    <li key={product._id} className="product-item">
                        <ProductPreview product={product} />

                        <section className="product-actions flex space-between">
                            <Link to={`/products/edit/${product._id}`} className="btn edit-btn">Edit</Link>
                            <button className="btn delete-btn"
                                onClick={() => onRemoveProduct(product._id)}>
                                Delete
                            </button>
                        </section>
                    </li>
                ))}
            </ul>
        </section>
    )
}
