import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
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

    async function onRemoveProduct(productId) {
        try {
            await productService.remove(productId)
            setProducts(prevProducts =>
                prevProducts.filter(product => product._id !== productId))
        } catch (err) {
            console.log('Failed to delete product')
        }
    }

    return (
        <section className="product-index">
            <header>
                <h2>Product Index</h2>
            </header>
            <Link to={`/product/edit`} className="btn edit-btn">Add Product</Link>
            {isLoading ? <Loader /> : <ProductList products={products} onRemoveProduct={onRemoveProduct} />}
        </section>
    )
}