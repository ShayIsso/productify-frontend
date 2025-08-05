import { storageService } from "./async-storage.service"
import products from './data/product.json' assert {type: 'json'}

const PRODUCT_KEY = 'productDB'

export const productService = {
    query,
    getById,
    remove
}

_initProductDB()

function _saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
}

function _initProductDB() {
    const stored = JSON.parse(localStorage.getItem(PRODUCT_KEY))
    if (!stored || !stored.length) _saveToStorage(PRODUCT_KEY, products)
}

async function query() {
    let products = await storageService.query(PRODUCT_KEY)
    return products
}

function getById(productId) {
    return storageService.get(PRODUCT_KEY, productId)
}

async function remove(productId) {
    await storageService.remove(PRODUCT_KEY, productId)
}

