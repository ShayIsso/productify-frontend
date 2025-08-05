export function ProductList({ products }) {
    return (
        <section className="product-list">
            <ul>
                {products.map(proudct => (
                    <li key={proudct._id}>
                        {proudct.name}
                    </li>
                ))}
            </ul>
        </section>
    )
}