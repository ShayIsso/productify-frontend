import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { productService } from '../services/product.service'
import { ProductList } from '../cmps/ProductList'
import { Loader } from '../cmps/Loader'
import { ProductFilter } from '../cmps/ProductFilter'
import { getExistingProperties } from '../services/util.service'
import { FaPlus } from "react-icons/fa"
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'
import { EmptyState } from '../cmps/EmptyState'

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
            showSuccessMsg('Product removed')
        } catch {
            showErrorMsg('Failed to delete product')
        }
    }

    return (
        <section className="product-index container">
            <header className="index-header">
                <ProductFilter filterBy={filterBy} onSetFilterBy={onSetFilter} />

                <Link to="/product/edit" className="add">
                    <FaPlus />
                    Add Product
                </Link>
            </header>

            {isLoading ? (
                <Loader />
            ) : products.length === 0 ? (
                < EmptyState onClear={() => onSetFilter(productService.getDefaultFilter())} />
            ) : (
                <ProductList products={products} onRemoveProduct={onRemoveProduct} />
            )}
        </section>
    )
}
