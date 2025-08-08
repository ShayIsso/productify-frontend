
import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { productService } from '../services/product.service'
import { Loader } from '../cmps/Loader'
import { ProductForm } from '../cmps/ProductForm'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'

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


    async function onSaveProduct(product) {
        try {
            await productService.save(product)
            const msg = product._id
                ? 'Product updated successfully'
                : 'Product added successfully'
            showSuccessMsg(msg)
            navigate('/product')
        } catch (err) {
            console.error('Failed to save product:', err)
            showErrorMsg('Failed to save product')
        }
    }



    function onCancel() {
        navigate('/product')
    }

    if (isLoading) return <Loader />

    return (
        <section className="product-edit container">
            <h2>{productId ? 'Edit Product' : 'Add Product'}</h2>
            <ProductForm product={productToEdit} onSaveProduct={onSaveProduct} onCancel={onCancel} />
        </section>
    )
}