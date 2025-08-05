import { storageService } from "./async-storage.service"
import products from './data/product.json' assert {type: 'json'}

const PRODUCT_KEY = 'productDB'

export const productService = {
    query,
    getById,
    remove,
    save,
    getEmptyProduct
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

async function getById(productId) {
    return storageService.get(PRODUCT_KEY, productId)
}

async function remove(productId) {
    await storageService.remove(PRODUCT_KEY, productId)
}

async function save(productToSave) {
    if (productToSave._id) {
        return storageService.put(PRODUCT_KEY, productToSave)
    } else {
        return storageService.post(PRODUCT_KEY, productToSave)
    }
}

function getEmptyProduct(
    name = '',
    sku = '',
    description = '',
    type = 'vegetable',
    marketingDate = ''
) {
    return {
        name,
        sku,
        description: description || _generateRandomText(_getRandomInt(20, 60)),
        type: type || _getRandomValue(['vegetable', 'fruit', 'field']),
        marketingDate: marketingDate || _getToday()
    }
}

function _getToday() {
    return new Date().toISOString().split('T')[0]
}

function _getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function _getRandomValue(arr) {
    return arr[Math.floor(Math.random() * arr.length)]
}

function _generateRandomText(length = 20) {
    const words = ['fresh', 'organic', 'premium', 'natural', 'product', 'best', 'farm', 'field', 'seasonal']
    let text = ''
    while (text.length < length) {
        text += words[Math.floor(Math.random() * words.length)] + ' '
    }
    return text.trim()
}
