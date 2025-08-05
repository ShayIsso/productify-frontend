import { storageService } from "./async-storage.service"
import products from './data/product.json' assert {type: 'json'}

const PRODUCT_KEY = 'productDB'

export const productService = {
    query,
}

_initGigDB()

function _saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
}

function _initGigDB() {
    const stored = JSON.parse(localStorage.getItem(PRODUCT_KEY))
    if (!stored || !stored.length) _saveToStorage(PRODUCT_KEY, products)
}

async function query() {
    let products = await storageService.query(PRODUCT_KEY)
    return products
}