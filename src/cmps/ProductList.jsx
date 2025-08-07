import { ProductPreview } from './ProductPreview'

export function ProductList({ products, onRemoveProduct }) {
    return (
        <ul className="product-list">
            {products.map(prod => (
                <li key={prod._id} className="product-item">
                    <ProductPreview product={prod} onRemove={onRemoveProduct} />
                </li>
            ))}
        </ul>
    )
}
