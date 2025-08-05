
import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { productService } from '../services/product.service'
import { Loader } from '../cmps/Loader'

export function ProductEdit() {
    const [productToEdit, setProductToEdit] = useState(() => productService.getEmptyProduct())
    const [isLoading, setIsLoading] = useState(false)

    const { productId } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (!productId) return
        loadProduct(productId)
    }, [productId])

    async function loadProduct(productId) {
        try {
            setIsLoading(true)
            const product = await productService.getById(productId)
            setProductToEdit(product)
        } catch (err) {
            console.error('Failed to load product', err)
        } finally {
            setIsLoading(false)
        }
    }

    if (isLoading) return <Loader />

    return (
        <section className="product-edit">
            <h2>Product Edit</h2>
        </section>
    )
}