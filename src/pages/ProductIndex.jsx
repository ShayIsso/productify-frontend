import { useState, useEffect, useMemo } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import { productService } from '../services/product.service'
import { ProductList } from '../cmps/ProductList'
import { Loader } from '../cmps/Loader'
import { ProductFilter } from '../cmps/ProductFilter'
import { getExistingProperties } from '../services/util.service'

export function ProductIndex() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const filterBy = useMemo(
        () => productService.getFilterFromSearchParams(searchParams),
        [searchParams]
    )

    useEffect(() => {
        loadProducts(filterBy)
    }, [filterBy])

    function onSetFilter(partialFilter) {
        const updatedFilter = { ...filterBy, ...partialFilter }
        const paramsToSave = getExistingProperties(updatedFilter)
        setSearchParams(paramsToSave, { replace: true })
    }

    async function loadProducts(filter) {
        try {
            setIsLoading(true)
            const res = await productService.query(filter)
            setProducts(res)
        } catch (err) {
            console.error('Failed to load products', err)
        } finally {
            setIsLoading(false)
        }
    }

    async function onRemoveProduct(productId) {
        try {
            await productService.remove(productId)
            setProducts(prev => prev.filter(p => p._id !== productId))
        } catch {
            console.log('Failed to delete product')
        }
    }

    return (
        <section className="product-index container flow">
            <header className="index-header">
                <h2>Product Index</h2>
                <NavLink to="/product/edit" className="btn add">+ Add Product</NavLink>
            </header>

            <ProductFilter filterBy={filterBy} onSetFilterBy={onSetFilter} />

            {isLoading ? (
                <Loader />
            ) : products.length === 0 ? (
                <p className="empty-state">No products found.</p>
            ) : (
                <ProductList products={products} onRemoveProduct={onRemoveProduct} />
            )}
        </section>
    )
}
