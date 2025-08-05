import { ProductPreview } from "./ProductPreview";

export function ProductList({ products }) {
    return (
        <section className="product-list">
            <ul>
                {products.map(proudct => (
                    <li key={proudct._id}>
                        <ProductPreview product={proudct} />
                    </li>
                ))}
            </ul>
        </section>
    )
}