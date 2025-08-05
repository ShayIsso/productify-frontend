import { useState, useEffect, use } from 'react'
import { productService } from '../services/product.service'
import { ProductList } from '../cmps/ProductList'
import { Loader } from '../cmps/Loader'

export function ProductIndex() {
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        loadProducts()
    }, [])

    async function loadProducts() {
        try {
            setIsLoading(true)
            const products = await productService.query()
            setProducts(products)
        } catch (err) {
            console.error('Failed to load products', err)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section className="product-index">
            <header>
                <h2>Product Index</h2>
            </header>
            {isLoading ? <Loader /> : <ProductList products={products} />}
        </section>
    )
}